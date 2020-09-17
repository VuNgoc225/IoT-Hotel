<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Http;
use Guzzle\Http\Client;
// use Mqtt;
use Bluerhinos\phpMQTT;
use App\Jobs\MqttJob;
use Carbon\Carbon;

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
        $res = Http::withHeaders([
            'Cookie' => "ir-session-id=$ir_session_id",
        ])->get(self::$base_url."json/tagsch/server/io/get?from=0&count=20&sorted=reverse&what=all");
        return $res;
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
