<?php


namespace App\Http\Controllers;


use App\Models\Device;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;

class DeviceController extends Controller
{
    public function getAllStatus(){
        $devices = Device::all();
        $deviceArray = Array();
        foreach ($devices as $device){
            $statusElement = Array();
            $statusElement['name'] = $device->name;
            $statusElement['status'] = Redis::get($device->topic);
            $deviceArray[] = $statusElement;
        }
        return $deviceArray;
    }
}
