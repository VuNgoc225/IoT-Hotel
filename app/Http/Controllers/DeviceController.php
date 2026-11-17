<?php


namespace App\Http\Controllers;

use App\Models\Device;
use App\Models\DeviceTopic;
use App\Models\ActivityEvent;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;
use App\Exceptions\PermissionDenyException;
use App\Models\DeviceTopicParam;
use App\Models\DeviceType;
use App\Services\AuthenticationService;
use Illuminate\Support\Facades\Validator;


class DeviceController extends Controller
{
    private $authenticationService;

    public function __construct(AuthenticationService $authenticationService)
    {
        $this->authenticationService = $authenticationService;
    }

    public function index(Request $request)
    {
        $filters = $request->all();
        $page = $filters['page'] ?? 1;
        $perPage = $filters['per_page'] ?? 10;
        $branchCode = $filters['branch_code'] ?? '';
        $facilityCode = $filters['facility_code'] ?? '';
        $eqNo = $filters['eq_no'] ?? '';
        $deviceType = $filters['device_type'] ?? '';

        $rooms = $this->authenticationService->getEquipmentInfors(config('app.pms_token'))->rooms;

        $devices = Device::with('deviceTopics')
            ->with('deviceType')
            ->when(!empty($branchCode), function($query) use ($branchCode) {
                $query->where('branch_code', $branchCode);
            })
            ->when(!empty($facilityCode), function($query) use ($facilityCode) {
                $query->where('facility_code', $facilityCode);
            })
            ->when(!empty($eqNo), function($query) use ($eqNo) {
                $query->where('equipment_info_id', $eqNo);
            })
            ->when(!empty($deviceType), function($query) use ($deviceType) {
                $query->where('device_type_id', $deviceType);
            })
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get()
            ->map(function($item) use ($rooms) {
                $roomInfo = collect($rooms)
                    ->where('id', '=', $item->equipment_info_id)
                    ->first();

                return [
                    'id' => $item->id,
                    'device_name' => $item->name,
                    'device_type' => $item->deviceType->name,
                    'device_type_id' => $item->deviceType->id,
                    'area' => ucfirst($item->facility_code),
                    'eq_type' => $roomInfo['type'] ?? '',
                    'eq_no' => $roomInfo['name'] ?? '',
                    'connecttion' => $item->device_status,
                    'last_seen' => $item->device_last_seen,
                    'action' => $item->is_using
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $devices,
            'meta' => [
                'total' => Device::count(),
                'page' => $page,
                'perPage' => $perPage
            ]
        ]);
    }

    public function getDevicesInRoom($roomId)
    {
        $devices = Device::with('deviceTopics.deviceTopicParam')
            ->with('deviceType')
            ->where('equipment_info_id', $roomId)
            ->orderBy('device_type_id')
            ->get()
            ->map(function ($item) {
                $topics = [];

                foreach ($item->deviceTopics as $topic) {
                    $topicTmp = [
                        'device_id' => $item->id,
                        'topic_kind' => $topic->topic_kind,
                    ];
                    if ($topic->topic_kind == '1') {
                        $topicTmp['stt_topic'] = $topic->topic_address;
                        $topicTmp['type'] = $topic->deviceTopicParam->parameter;
                    }

                    if ($topic->topic_kind == '2') {
                        $topicTmp['cmd_topic'] = $topic->topic_address;
                        $topicTmp['type'] = $topic->deviceTopicParam->parameter;
                    }

                    $topicTmp['status'] = Redis::get($topic->topic_address);

                    $topics[] = $topicTmp;
                }

                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'data' => $item->data,
                    'type' => $this->convertToSnakeCase($item->deviceType->name),
                    'type_text' => $item->deviceType->name,
                    'last_seen' => $item->device_last_seen,
                    'topics' => $topics
                ];
            });

        return response()->json([
            'is_success' => true,
            'devices' => $devices
        ]);
    }

    // public function getAllStatus(Request $request){

    //     $equipment_info_id = 8;
    //     // $this->validateRoom($equipment_info_id, $request);

    //     $devices = Device::where('equipment_info_id', $equipment_info_id)->get();
    //     $device_ids = $devices->pluck('id')->toArray();
    //     $device_topics = DeviceTopic::select('*')->whereIn('device_id', $device_ids)->get();

    //     // foreach($device_topics as &$device_topic){
    //     //     $device_topic['status'] = Redis::get($device_topic->stt_topic);
    //     // }

    //     for($i = 0; $i < count($devices); $i++){
    //         $tmp_arr = [];
    //         for($j = 0; $j < count($device_topics); $j++){
    //             if($devices[$i]['id']  ==  $device_topics[$j]['device_id']){
    //                 $tmp_arr[] = $device_topics[$j];
    //             }
    //         }
    //         $devices[$i]->topics = $tmp_arr;
    //     }

    //     $RoomAndDevices = [];
    //     $RoomAndDevices['devices'] = $devices;

    //     return $RoomAndDevices;
    // }

    public function command(Request $request){
        $topic = $request->topic;
        // $this->validateTopic($request);

        $current_status = $request->status;
        $message = $request->status;
        $topic_type = $request->topic_type;
        $mqtt = resolve('SingletonMQTTClient');
        $rs = null;

        switch ($topic_type) {
            case 'boolean':
                $rs = $mqtt->public($topic, $message);
                break;

            case 'integer_100':
                $rs = $mqtt->public($topic, $current_status);
                break;

            case 'rgb':
                $cmd_topics = $request->topics;
                foreach($cmd_topics as $cmd_topic){
                    $rs = $mqtt->public($cmd_topic['topic'], $cmd_topic['value']);
                }
                break;

            case 'toggle_rgb':
                $cmd_topics = $request->topics;
                foreach($cmd_topics as $cmd_topic){
                    $rs = $mqtt->public($cmd_topic['topic'], $cmd_topic['value']);
                }
                break;

            case 'media_volume':
                $rs = $mqtt->public($topic, $current_status);
                break;

            case 'media_play_stop':
                $rs = $mqtt->public($topic, $current_status);
                break;

            default:
                $rs = $mqtt->public($topic, $message);
                break;
        }

        $commandTopics = is_array($request->topics) ? $request->topics : [];
        $activityTopic = $topic ?: (isset($commandTopics[0]['topic']) ? $commandTopics[0]['topic'] : null);
        $deviceTopic = $activityTopic
            ? DeviceTopic::with('device')->where('topic_address', $activityTopic)->first()
            : null;
        $device = $deviceTopic ? $deviceTopic->device : null;

        try {
            ActivityEvent::create([
                'room_id' => $device ? $device->equipment_info_id : null,
                'device_id' => $device ? $device->id : null,
                'device_name' => $device ? $device->name : null,
                'event_type' => 'command',
                'title' => 'Đã gửi lệnh điều khiển',
                'message' => ($device ? $device->name : 'Thiết bị') . ' · giá trị ' . mb_substr((string) $message, 0, 120),
                'metadata' => ['topic_type' => $topic_type],
            ]);
        } catch (\Throwable $exception) {
            // Command delivery should continue even if activity logging is unavailable.
        }

        if (in_array($topic_type, ['rgb', 'toggle_rgb'], true)) {
            return ["topics" => $commandTopics, "rs" => $rs];
        }

        return ["topic" => $topic, "message" => $message, "rs" => $rs];
    }

    public function create(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'operator_code' => 'required',
            'branch_code' => 'required',
            'facility_code' => 'required',
            'device_name' => 'required',
            'device_code' => 'required',
            'equipment_info_id' => 'nullable',
            'device_type_id' => 'required',
            'device_topics' => 'required|array|min:1'
        ]);

        $dataRequest = $request->all();

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 422);
        }
        
        return DB::transaction(function() use ($dataRequest) {
            $device = Device::create([
                'operator_code' => $dataRequest['operator_code'],
                'branch_code' => $dataRequest['branch_code'],
                'facility_code' => $dataRequest['facility_code'],
                'equipment_info_id' => empty($dataRequest['equipment_info_id']) ? null : $dataRequest['equipment_info_id'],
                'name' => $dataRequest['device_name'],
                'device_code' => $dataRequest['device_code'],
                'device_type_id' => $dataRequest['device_type_id'],
                'modified_employee_id' => 10
            ]);

            foreach ($dataRequest['device_topics'] as $topic) {
                $deviceTopic = DeviceTopic::create([
                    'topic_kind' => $topic['topic_kind'],
                    'device_id' => $device->id,
                    'topic_address' => $topic['topic_address'],
                    'modified_employee_id' => 10,
                ]);

                DeviceTopicParam::create([
                    'device_topic_id' => $deviceTopic->id,
                    'function_name' => $topic['topic_function_name'],
                    'parameter' => $topic['topic_parameter'],
                    'modified_employee_id' => 10
                ]);
            }

            return response()->json([
                'success' => true,
                'device' => $device
            ]);
        });
    }

    public function getDeviceTypes()
    {
        return response()->json([
            'device_type' => DeviceType::get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'name' => $item->name
                    ];
                })
        ]);
    }

    private function validateRoom($roomId, $request){
        if($request->is_admin){
            return true;
        }

        $room = collect($request->rooms)->firstWhere('id', $roomId);

        if(blank($room)){
            throw new PermissionDenyException;
        }
    }

    private function validateTopic($request){
        if($request->is_admin){
            return true;
        }

        $topic = $request->topic;
        if($topic){
            $roomIds = DeviceTopic::roomIdByTopic($topic);
            $room = collect($request->rooms)->whereIn('id', $roomIds);

            if(blank($room)){
                throw new PermissionDenyException;
            }
        }

        $topics = $request->topics;
        if($topics){
            foreach ($topics as $topic) {
                $roomIds = DeviceTopic::roomIdByTopic($topic);
                $room = collect($request->rooms)->whereIn('id', $roomIds);

                if(blank($room)){
                    throw new PermissionDenyException;
                }
            }
        }
    }

    private function convertToSnakeCase($inputString)
    {
        $snakeCase = str_replace(' ', '_', $inputString);

        return strtolower($snakeCase);
    }
}
