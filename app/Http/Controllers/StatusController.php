<?php


namespace App\Http\Controllers;


use Illuminate\Support\Facades\Redis;

class StatusController extends Controller
{
    public function getAllStatus(){
        $totalStatus = Array();
        $redisKeys = Redis::keys('*');

        foreach ($redisKeys as $redisKey){
            $totalStatus[$redisKey] = Redis::get($redisKey);
        }

        return json_encode($totalStatus);
    }
}
