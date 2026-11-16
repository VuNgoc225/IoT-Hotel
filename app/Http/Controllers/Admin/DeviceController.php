<?php


namespace App\Http\Controllers\Admin;

use App\Models\Device;
use App\Models\Scenario;
use App\Models\DeviceTopic;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Redis;
use Illuminate\Support\Facades\Validator;
use App\Exceptions\PermissionDenyException;


class DeviceController extends Controller
{
    public function getAll(Request $request){
        $equipment_info_id = $request->get('equipment_info_id');
        $query = Device::query();
        if(!blank($equipment_info_id)){
            $query->where('equipment_info_id', $equipment_info_id);
        }

        if($request->deviceType){
            $deviceTypes = collect(explode(',', $request->deviceType))->map(function($item){
                return trim($item);
            });
            $query->whereIn('type', $deviceTypes->toArray());
        }

        $devices = $query->get();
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
            exec('pkill -f "php artisan mqtt:listen >> storage/logs/mqtt-listener-standard.log"');
            exec('pkill -f "php artisan reverb:start --host=0.0.0.0 --port=6001 >> storage/logs/websocket-standard.log"');
            return response()->json(["msg" => "Create Device Successfully !","data" => $request->all()]);
        } catch (\Throwable $th) {
            return response()->json(["error" => "Can't create data of device."]);
        }
    }
}
