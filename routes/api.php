<?php

use App\Http\Controllers\DeviceController;
use App\Http\Controllers\ScenariosController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:api')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/devices', [DeviceController::class, 'getAllStatus']);
Route::get('/mqtt', [DeviceController::class, 'mqttListener']);
Route::post('/devices/toggle_light', [DeviceController::class, 'toggle_light']);
Route::get('/scenarios', [ScenariosController::class, 'index']);
