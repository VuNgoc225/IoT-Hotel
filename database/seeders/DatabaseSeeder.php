<?php

namespace Database\Seeders;

use App\Models\Device;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        DB::transaction(function () {
            $devices = [
                ["equipment_info_id" => "1" , "name" => "Light 01" , "topic" => '/knx/light/light01/stt' , "cmd_topic" => "/knx/light/light01/cmd"],
                ["equipment_info_id" => "1" , "name" => "Light 02" , "topic" => '/knx/light/light02/stt' , "cmd_topic" => "/knx/light/light02/cmd"],
                ["equipment_info_id" => "1" , "name" => "Light 03" , "topic" => '/knx/light/light03/stt' , "cmd_topic" => "/knx/light/light03/cmd"],
                ["equipment_info_id" => "1" , "name" => "Light 04" , "topic" => '/knx/light/light04/stt' , "cmd_topic" => "/knx/light/light04/cmd"],
                ["equipment_info_id" => "1" , "name" => "Light 05" , "topic" => '/knx/light/light05/stt' , "cmd_topic" => "/knx/light/light05/cmd"],
                ["equipment_info_id" => "2" , "name" => "MQTT Light 01" , "topic" => 'eec/light/light01/onoff/stt' , "cmd_topic" => "eec/light/light01/onoff/cmd"],
                ["equipment_info_id" => "2" , "name" => "MQTT Light 02" , "topic" => 'eec/light/light02/onoff/stt' , "cmd_topic" => "eec/light/light02/onoff/cmd"],
                ["equipment_info_id" => "2" , "name" => "MQTT Light 03" , "topic" => 'eec/light/light03/onoff/stt' , "cmd_topic" => "eec/light/light03/onoff/cmd"],
                ["equipment_info_id" => "2" , "name" => "MQTT Light 04 On/Off" , "topic" => 'eec/light/light04/onoff/stt' , "cmd_topic" => "eec/light/light04/onoff/cmd"],
                ["equipment_info_id" => "2" , "name" => "MQTT Light 04 Dimmer " , "topic" => 'eec/light/light04/value/stt' , "cmd_topic" => "eec/light/light04/value/cmd"],
            ];
            foreach ($devices as $device) {
                $newDevice = new Device();
                $newDevice->equipment_info_id = $device['equipment_info_id'];
                $newDevice->name = $device['name'];
                $newDevice->topic = $device['topic'];
                $newDevice->cmd_topic = $device['cmd_topic'];
                $newDevice->save();
            }
        });
    }
}
