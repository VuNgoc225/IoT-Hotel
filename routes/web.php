<?php

use App\Http\Controllers\DeviceController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IRidiumController;
use App\Http\Controllers\RoomController;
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
Route::get('iridium', [IRidiumController::class, 'index']);
Route::get('mqtt', [IRidiumController::class, 'mqtt']);
Route::get('/redis', function () {
    Redis::set("test", 20);
    $app = Redis::get("testtopic01");
    pre_print($app);
});
Route::get('mqtt_subscrible_to_topic', [IRidiumController::class, 'mqtt_subscrible_to_topic']);
Route::get('sub_and_wait', [IRidiumController::class, 'sub_and_wait']);
Route::get('heathcheck', [IRidiumController::class, 'heathcheck']);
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
