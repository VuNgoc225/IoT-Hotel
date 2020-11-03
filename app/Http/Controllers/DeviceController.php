<?php


namespace App\Http\Controllers;


use App\Models\Device;
use App\Models\DeviceTopic;
use App\Services\MQTTClient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;

class DeviceController extends Controller
{
    public function mqttListener(Request $request){

        shell_exec("kill -9 $(pgrep -f mqtt:listen)");
        $cmd = "php artisan mqtt:listen >> storage/logs/mqtt-listener-standard.log 2>&1 &";
        shell_exec('cd /var/www/mansions_smart_hotel && '.$cmd);
        $result = shell_exec("pgrep -f mqtt:listen");

        return response()->json([
            'result' => $result
        ]);
    }

    public function getAllStatus(Request $request){
        $equipment_info_id = $request->get('equipment_info_id');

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

    public function toggle_light(Request $request){
        $topic = $request->input('topic');
        $current_status = $request->input('status');
        $topic_type = $request->input('topic_type');

        $message = "1";
        $mqtt = resolve('SingletonMQTTClient');

        if($topic_type == "integer_100"){
            $rs = $mqtt->public($topic, $current_status);
            return ["topic" => $topic,"topic_type" =>  "integer_100", "new_status" => $current_status, "rs" => $rs];
        }else if($topic_type == "rgb"){
            $cmd_topics = $request->input('topics');
            foreach($cmd_topics as $cmd_topic){
                $mqtt->public($cmd_topic['topic'], $cmd_topic['value']);
            }
            return ["topic" => $topic,"topic_type" =>  "rgb"];
        }else if($topic_type == 'toggle_rgb'){
            $cmd_topics_str = $request->input('topics');
            $topics = explode(',', $cmd_topics_str);
            if($current_status == "1"){
                $message = "0";
            }

            foreach($topics as $topic){
                $mqtt->public($topic, $message);
            }
            return ["topics" => $topics,"topic_type" =>  "toggle_rgb", "new_status" => $message];
        }else if($topic_type == "media_volume"){
            $rs = $mqtt->public($topic, $current_status);
            return ["topic" => $topic,"topic_type" =>  "media_volume", "new_status" => $current_status, "rs" => $rs];
        }else if($topic_type == "media_play_stop"){
            $rs = $mqtt->public($topic, $current_status);
            return ["topic" => $topic,"topic_type" =>  "media_play_stop", "new_status" => $current_status, "rs" => $rs];
        }else{
            if($current_status == "1"){
                $message = "0";
            }
        }

        $rs = $mqtt->public($topic, $message);
        return ["topic" => $topic, "pre_status" => $current_status,"new_status" => $message, "rs" => $rs];
    }
}
