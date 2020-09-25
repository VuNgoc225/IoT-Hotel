<?php


namespace App\Http\Controllers;


use App\Models\Device;
use App\Services\MQTTClient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;

class DeviceController extends Controller
{
    public function getAllStatus(Request $request){
        $equipment_info_id = $request->get('equipment_info_id');

        $roomInfo = DB::table('equipment_infos')
            ->where('id' , $equipment_info_id)
            ->select('equipment_infos.id' , 'equipment_infos.operator_code', 'equipment_infos.branch_code', 'equipment_infos.facility_code', 'equipment_infos.equipment_code')
            ->get();
        $devices = Device::where('equipment_info_id', $equipment_info_id)->get();
        $deviceArray = Array();

        foreach ($devices as $device){
            $statusElement = Array();
            $statusElement['id'] = $device->id;
            $statusElement['name'] = $device->name;
            $statusElement['status'] = Redis::get($device->topic);
            $statusElement['cmd_topic'] = $device->cmd_topic;
            $deviceArray[] = $statusElement;
        }
        $RoomAndDevices = [];
        $RoomAndDevices['roomInfo'] = $roomInfo;
        $RoomAndDevices['devices'] = $deviceArray;

        return $RoomAndDevices;
    }

    public function toggle_light(Request $request){
        $topic = $request->input('topic');
        $current_status = $request->input('status');
        $message = "1";
        if($current_status == "1"){
            $message = "0";
        }

        $mqtt = resolve('SingletonMQTTClient');
        $rs = $mqtt->public($topic, $message);

        return ["topic" => $topic, "pre_status" => $current_status,"new_status" => $message, "rs" => $rs];
    }
}
