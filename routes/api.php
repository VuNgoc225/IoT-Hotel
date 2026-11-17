<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DeviceController;
use App\Http\Controllers\ActivityEventController;
use App\Http\Controllers\SystemSettingsController;
use Illuminate\Broadcasting\BroadcastController;
use App\Http\Controllers\Admin\DeviceController as AdminDeviceController;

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

Route::post('/users/login', [UserController::class, 'login']);

// Route::middleware(['user-authentication', 'auth:room-api'])->group(function () {
Route::middleware([])->group(function () {
    Route::post('/broadcasting/auth', [BroadcastController::class, 'authenticate']);
});

Route::middleware([])->group(function () {
    Route::get('/users/rooms', [UserController::class, 'rooms']);
    Route::get('/activity-events', [ActivityEventController::class, 'index']);
    Route::get('/system-settings', [SystemSettingsController::class, 'show']);
    Route::put('/system-settings', [SystemSettingsController::class, 'update']);
    // Route::get('/devices', [DeviceController::class, 'getAllStatus']);
    Route::get('/devices', [DeviceController::class, 'index']);
    Route::get('/device-in-room/{roomId}', [DeviceController::class, 'getDevicesInRoom']);
    Route::post('/devices/create', [DeviceController::class, 'create']);
    Route::post('/devices/command', [DeviceController::class, 'command']);
});

Route::post('/admin/devices', [AdminDeviceController::class, 'create']);
Route::get('/admin/devices', [AdminDeviceController::class, 'getAll']);
Route::get('/device-types', [DeviceController::class, 'getDeviceTypes']);
