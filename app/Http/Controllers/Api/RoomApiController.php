<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

class RoomApiController extends Controller{
    public function index(){
        $room_status = [
            "light01" => 1,
            "light02" => 0,
            "light03" => 1,
            "light04" => 0,
            "light05" => 1,
        ];
        return json_encode($room_status);
    }
}
