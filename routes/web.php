<?php

use App\Http\Controllers\DeviceController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IRidiumRestController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\RabbitMqController;
use Illuminate\Support\Facades\Redis;
use Illuminate\Http\Request;
/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});
Route::get('iridium_api', [IRidiumRestController::class, 'index']);
Route::get('iridium_api/room', [IRidiumRestController::class, 'room']);
Route::get('iridium_api/get_all_lights', [IRidiumRestController::class, 'getAllLights']);
Route::get('iridium_api/set_light', [IRidiumRestController::class, 'setLight']);
Route::get('heathcheck', [IRidiumRestController::class, 'heathcheck']);
Route::get('room', [RoomController::class, 'index']);
Route::get('api/room', function (Request $request){
    $idx = (int) $request->query('idx');
    $s_even = 0;
    $s_odd = 1;

    if($idx % 2 == 0){
        $s_even = 1;
        $s_odd = 0;
    }
    $room_status = [
        ["id" => "light01", "name" => "Light 01", "status" => $s_odd],
        ["id" => "light02", "name" => "Light 02", "status" => $s_even],
        ["id" => "light03", "name" => "Light 03", "status" => $s_odd],
        ["id" => "light04", "name" => "Light 04", "status" => $s_even],
        ["id" => "light05", "name" => "Light 05", "status" => $s_odd],
    ];
//    return json_encode($room_status);
    return response()
        ->json($room_status);
});

Route::get('/send_message', [RabbitMqController::class, 'index']);
Route::get('/emit_topic', [RabbitMqController::class, 'emit_topic']);
