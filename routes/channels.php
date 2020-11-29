<?php

use App\Models\Device;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Broadcast;

/*
|--------------------------------------------------------------------------
| Broadcast Channels
|--------------------------------------------------------------------------
|
| Here you may register all of the event broadcasting channels that your
| application supports. The given channel authorization callbacks are
| used to check if an authenticated user can listen to the channel.
|
*/


// Broadcast::channel('private-Devices.{id}', function ($user, $id) {
//     return true;
//     if ($user->id === $id) {
//         return array('name' => "XXX");
//     }
// });

Broadcast::channel('Devices.{id}', function ($rooms, $id) {
    $roomIds = Arr::pluck($rooms, 'id');
    $device = Device::whereIn('equipment_info_id', $roomIds)->find($id);
    return $device;
}, ['guards' => 'room-api']);
