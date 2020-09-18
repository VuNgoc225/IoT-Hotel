<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Device;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Guzzle\Http\Client;
// use Mqtt;
use Bluerhinos\phpMQTT;
use App\Jobs\MqttJob;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;

class IRidiumRestController extends Controller
{
    protected static $base_url = "http://192.168.1.20:8888/";
    protected static $idirium_password = "2007";
    /**
     * Get cookies from iridium server
     *
     * @param
     * @return cookies
     */
    public function index()
    {
        $response = Http::asForm()->withOptions([
            'allow_redirects' => false,
        ])->post(self::$base_url.'html/login', [ // ipv4 address
            'Password' => self::$idirium_password,
            'name' => 'authform',
            'Login' => 'admin'
        ]);

        $res_headers_cookie = isset($response->headers()["Set-Cookie"]) ? $response->headers()["Set-Cookie"][0] : '';

        $re = '/(?<=\ir-session-id=)(.*?)(?=\;)/m';
        preg_match_all($re, $res_headers_cookie, $matches, PREG_SET_ORDER, 0);
        if(count($matches)){
            return $matches[0][0];
        }else{
            return "Login fails";
        }
    }

    public function room(){
        return view('iridium_api.room');
    }

    public function getAllLights(Request $request){
        $ir_session_id = $request->input('ir_session_id');
        $equipment_info_id = $request->input('equipment_info_id');

        $roomInfo = DB::table('equipment_infos')
            ->where('id' , $equipment_info_id)
            ->select('equipment_infos.id' , 'equipment_infos.operator_code', 'equipment_infos.branch_code', 'equipment_infos.facility_code', 'equipment_infos.equipment_code')
            ->get();
        $devices = Device::where('equipment_info_id', $equipment_info_id)->get();
        $RoomAndDevices = [];
        $RoomAndDevices['roomInfo'] = $roomInfo;

        $rest_iridium_res = Http::withHeaders([
            'Cookie' => "ir-session-id=$ir_session_id",
        ])->get(self::$base_url."json/tags/server/io/get?sorted=reverse&what=all");
        $devices_status = [];

        foreach ($devices as $device){
            $device_tag_name = $device->tag_name;
            $statusElement = Array();
            $statusElement['id'] = $device->id;
            $statusElement['name'] = $device->name;
            $statusElement['tag_name'] = $device->tag_name;


            foreach ($rest_iridium_res['tags'] as $rest_iridium){
                if($device_tag_name == $rest_iridium[1]){
                    $statusElement['status'] = $rest_iridium[3];
                }
            }
            $devices_status[] = $statusElement;
        }
        $RoomAndDevices['devices'] = $devices_status;
        return $RoomAndDevices;
    }

    public function setLight(Request $request){
        $ir_session_id = $request->input('ir_session_id');
        $device_name = $request->input('name');
        $device_value = $request->input('value');

        $res = Http::withHeaders([
            'Cookie' => "ir-session-id=$ir_session_id",
        ])->get(self::$base_url."json/ok/server/channel/set?name=$device_name&value=$device_value");
        return $res;
    }

    public function heathcheck()
    {
        return json_encode("{status: ok}");
    }
}
