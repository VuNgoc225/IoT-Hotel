<?php


namespace App\Http\Controllers;

use App\Models\Device;
use App\Models\DeviceTopic;
use App\Models\Scenario;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;
use App\Exceptions\PermissionDenyException;
use Illuminate\Support\Facades\Validator;


class DeviceController extends Controller
{
    public function getAllStatus(Request $request){

        $equipment_info_id = $request->get('equipment_info_id');
        $this->validateRoom($equipment_info_id, $request);

        $roomInfo = DB::table('equipment_infos')
            ->where('id' , $equipment_info_id)
            ->select('equipment_infos.id' , 'equipment_infos.operator_code', 'equipment_infos.branch_code', 'equipment_infos.facility_code', 'equipment_infos.equipment_code')
            ->get();
        $devices = Device::where('equipment_info_id', $equipment_info_id)->get();
        $device_ids = $devices->pluck('id')->toArray();
        $device_topics = DeviceTopic::select('stt_topic', 'cmd_topic', 'type','device_id')->whereIn('device_id', $device_ids)->get();

        foreach($device_topics as &$device_topic){
            $device_topic['status'] = Redis::get($device_topic->stt_topic);
        }

        for($i = 0; $i < count($devices); $i++){
            $tmp_arr = [];
            for($j = 0; $j < count($device_topics); $j++){
                if($devices[$i]['id']  ==  $device_topics[$j]['device_id']){
                    $tmp_arr[] = $device_topics[$j];
                }
            }
            $devices[$i]->topics = $tmp_arr;
        }

        $RoomAndDevices = [];
        $RoomAndDevices['roomInfo'] = $roomInfo;
        $RoomAndDevices['devices'] = $devices;

        return $RoomAndDevices;
    }

    public function command(Request $request){
        $topic = $request->topic;
        $this->validateTopic($request);

        $current_status = $request->status;
        $message = $request->status;
        $topic_type = $request->topic_type;
        $mqtt = resolve('SingletonMQTTClient');

        switch ($topic_type) {
            case 'boolean':
                $rs = $mqtt->public($topic, $message);
                return ["topic" => $topic, "message" => $message, "rs" => $rs];

            case 'integer_100':
                $rs = $mqtt->public($topic, $current_status);
                return ["topic" => $topic, "message" => $message, "rs" => $rs];

            case 'rgb':
                $cmd_topics = $request->topics;
                foreach($cmd_topics as $cmd_topic){
                    $rs = $mqtt->public($cmd_topic['topic'], $cmd_topic['value']);
                }
                return ["topics" => $cmd_topics, "rs" => $rs];

            case 'toggle_rgb':
                $cmd_topics = $request->topics;
                foreach($cmd_topics as $cmd_topic){
                    $rs = $mqtt->public($cmd_topic['topic'], $cmd_topic['value']);
                }

                return ["topics" => $cmd_topics, "rs" => $rs];

            case 'media_volume':
                $rs = $mqtt->public($topic, $current_status);
                return ["topic" => $topic, "message" => $message, "rs" => $rs];

            case 'media_play_stop':
                $rs = $mqtt->public($topic, $current_status);
                return ["topic" => $topic, "message" => $message, "rs" => $rs];

            default:
                $rs = $mqtt->public($topic, $message);
                return ["topic" => $topic, "message" => $message, "rs" => $rs];
        }
    }

    public function create(Request $request){
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'equipment_info_id' => 'required',
            'tag_name' => 'required',
            'type' => 'required',
            'data' => 'array',
            'device_topics' => 'required|array|min:1'
        ]);
         if ($validator->fails()) {
             return response()->json(['error' => 'Invalid data.'], 404);
         }
        try {
            $newDevice = new Device();
            DB::transaction(function () use ($request, &$newDevice) {
                $newDevice->name = $request->name;
                $newDevice->equipment_info_id = $request->equipment_info_id;
                $newDevice->tag_name = $request->tag_name;
                $newDevice->type = $request->type;
                if(array_key_exists("data", $request)) {
                    $newDevice->data = $request->data;
                }
                $newDevice->saveOrFail();
            });
            foreach($request->device_topics as $device_topic) {
                DB::transaction(function () use ($newDevice, $device_topic) {
                    $new_device_topic = new DeviceTopic();
                    $new_device_topic->device_id = $newDevice->id;
                    $new_device_topic->stt_topic = $device_topic['stt_topic'];
                    $new_device_topic->cmd_topic = $device_topic['cmd_topic'];
                    $new_device_topic->type = $device_topic['type'];
                    $new_device_topic->saveOrFail();
                });
            }
            return response()->json(["msg" => "Create Device Successfully !","data" => $request->all()]);
        } catch (\Throwable $th) {
            return response()->json(["error" => "Can't create data of device."]);
        }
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
            $roomId = DeviceTopic::roomIdByTopic($topic);
            $room = collect($request->rooms)->firstWhere('id', $roomId);

            if(blank($room)){
                throw new PermissionDenyException;
            }
        }

        $topics = $request->topics;
        if($topics){
            foreach ($topics as $topic) {
                $roomId = DeviceTopic::roomIdByTopic($topic);
                $room = collect($request->rooms)->firstWhere('id', $roomId);

                if(blank($room)){
                    throw new PermissionDenyException;
                }
            }
        }
    }
}
