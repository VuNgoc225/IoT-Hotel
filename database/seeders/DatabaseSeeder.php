<?php

namespace Database\Seeders;

use App\Models\Device;
use App\Models\DeviceTopic;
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
                ["id" => 1, "equipment_info_id" => "1", "name" => "Light 01", "tag_name" =>  "KNX.Light 01", "type" => "light"],
                ["id" => 2, "equipment_info_id" => "1", "name" => "Light 02", "tag_name" =>  "KNX.Light 02", "type" => "light"],
                ["id" => 3, "equipment_info_id" => "1", "name" => "Light 03", "tag_name" =>  "KNX.Light 03", "type" => "light"],
                ["id" => 4, "equipment_info_id" => "1", "name" => "Light 04", "tag_name" =>  "KNX.Light 04", "type" => "light"],
                ["id" => 5, "equipment_info_id" => "1", "name" => "Light 05", "tag_name" =>  "KNX.Light 05", "type" => "light"],

                ["id" => 6, "equipment_info_id" => "2", "name" => "Light 01", "tag_name" =>  "null 01", "type" => "light"],
                ["id" => 7, "equipment_info_id" => "2", "name" => "Light 02", "tag_name" =>  "null 02", "type" => "light"],
                ["id" => 8, "equipment_info_id" => "2", "name" => "Light 03", "tag_name" =>  "null 03", "type" => "light"],
                ["id" => 9, "equipment_info_id" => "2", "name" => "Light 04 - Bright Light", "tag_name" =>  "null 05", "type" => "bright_light"],

                ["id" => 10, "equipment_info_id" => "3", "name" => "Light 01 Onoff", "tag_name" =>  "null 07", "type" => "light"],
                ["id" => 11, "equipment_info_id" => "3", "name" => "Light 02 Onoff", "tag_name" =>  "null 08", "type" => "light"],
                ["id" => 12, "equipment_info_id" => "3", "name" => "Light 03 Onoff", "tag_name" =>  "null 09", "type" => "light"],
                ["id" => 13, "equipment_info_id" => "3", "name" => "Light 04 - Bright Light", "tag_name" =>  "null 10", "type" => "bright_light"],
                ["id" => 14, "equipment_info_id" => "3", "name" => "Light 05 - RGB Light", "tag_name" =>  "null 11", "type" => "rgb_light"],
                ["id" => 15, "equipment_info_id" => "3", "name" => "Media player", "tag_name" =>  "null 15", "type" => "media_player"],

            ];
            foreach ($devices as $device) {
                $newDevice = new Device();
                $newDevice->equipment_info_id = $device['equipment_info_id'];
                $newDevice->name = $device['name'];
                $newDevice->tag_name = $device['tag_name'];
                $newDevice->type = $device['type'];
                $newDevice->save();
            }
        });

        DB::transaction(function () {
            $device_topics = [
                ["device_id" => 1, "stt_topic" => "/knx/light/light01/stt", "cmd_topic" =>  "/knx/light/light01/cmd", "type" => "boolean"],
                ["device_id" => 2, "stt_topic" => "/knx/light/light02/stt", "cmd_topic" =>  "/knx/light/light02/cmd", "type" => "boolean"],
                ["device_id" => 3, "stt_topic" => "/knx/light/light03/stt", "cmd_topic" =>  "/knx/light/light03/cmd", "type" => "boolean"],
                ["device_id" => 4, "stt_topic" => "/knx/light/light04/stt", "cmd_topic" =>  "/knx/light/light04/cmd", "type" => "boolean"],
                ["device_id" => 5, "stt_topic" => "/knx/light/light05/stt", "cmd_topic" =>  "/knx/light/light05/cmd", "type" => "boolean"],
                ["device_id" => 15, "stt_topic" => "/knx/light/light05/stt", "cmd_topic" =>  "/knx/light/light05/cmd", "type" => "boolean"],

                ["device_id" => 6, "stt_topic" => "eec/light/light01/onoff/stt", "cmd_topic" =>  "eec/light/light01/onoff/cmd", "type" => "boolean"],
                ["device_id" => 7, "stt_topic" => "eec/light/light02/onoff/stt", "cmd_topic" =>  "eec/light/light02/onoff/cmd", "type" => "boolean"],
                ["device_id" => 8, "stt_topic" => "eec/light/light03/onoff/stt", "cmd_topic" =>  "eec/light/light03/onoff/cmd", "type" => "boolean"],
                ["device_id" => 9, "stt_topic" => "eec/light/light04/onoff/stt", "cmd_topic" =>  "eec/light/light04/onoff/cmd", "type" => "boolean"],
                ["device_id" => 9, "stt_topic" => "eec/light/light04/value/stt", "cmd_topic" =>  "eec/light/light04/value/cmd", "type" => "integer_100"],

                ["device_id" => 10, "stt_topic" => "vali/lights/light01/onoff/stt", "cmd_topic" =>  "vali/lights/light01/onoff/cmd", "type" => "boolean"],
                ["device_id" => 11, "stt_topic" => "vali/lights/light02/onoff/stt", "cmd_topic" =>  "vali/lights/light02/onoff/cmd", "type" => "boolean"],
                ["device_id" => 12, "stt_topic" => "vali/lights/light03/onoff/stt", "cmd_topic" =>  "vali/lights/light03/onoff/cmd", "type" => "boolean"],
                ["device_id" => 13, "stt_topic" => "vali/lights/light04/onoff/stt", "cmd_topic" =>  "vali/lights/light04/onoff/cmd", "type" => "boolean"],
                ["device_id" => 13, "stt_topic" => "vali/lights/light04/value/stt", "cmd_topic" =>  "vali/lights/light04/value/cmd", "type" => "integer_100"],

                ["device_id" => 14, "stt_topic" => "vali/rgb/red/onoff/stt", "cmd_topic" =>  "vali/rgb/red/onoff/cmd", "type" => "boolean"],
                ["device_id" => 14, "stt_topic" => "vali/rgb/red/value/stt", "cmd_topic" =>  "vali/rgb/red/value/cmd", "type" => "integer_red"],
                ["device_id" => 14, "stt_topic" => "vali/rgb/green/onoff/stt", "cmd_topic" =>  "vali/rgb/green/onoff/cmd", "type" => "boolean"],
                ["device_id" => 14, "stt_topic" => "vali/rgb/green/value/stt", "cmd_topic" =>  "vali/rgb/green/value/cmd", "type" => "integer_green"],
                ["device_id" => 14, "stt_topic" => "vali/rgb/blue/onoff/stt", "cmd_topic" =>  "vali/rgb/blue/onoff/cmd", "type" => "boolean"],
                ["device_id" => 14, "stt_topic" => "vali/rgb/blue/value/stt", "cmd_topic" =>  "vali/rgb/blue/value/cmd", "type" => "integer_blue"],

                ["device_id" => 15, "stt_topic" => "vali/media/onoff/stt", "cmd_topic" =>  "vali/media/onoff/cmd", "type" => "integer_100"],
                ["device_id" => 15, "stt_topic" => "vali/media/playstop/stt", "cmd_topic" =>  "vali/media/playstop/cmd", "type" => "media_play_stop"],
                ["device_id" => 15, "stt_topic" => "", "cmd_topic" =>  "vali/media/skip/cmd", "type" => "media_skip"],
                ["device_id" => 15, "stt_topic" => "vali/media/volume/stt", "cmd_topic" =>  "vali/media/volume/cmd", "type" => "media_volume"],
                ["device_id" => 15, "stt_topic" => "", "cmd_topic" =>  "vali/media/pair/cmd", "type" => "media_pair"],


            ];
            foreach ($device_topics as $device_topic) {
                $new_device_topic = new DeviceTopic();
                $new_device_topic->device_id = $device_topic['device_id'];
                $new_device_topic->stt_topic = $device_topic['stt_topic'];
                $new_device_topic->cmd_topic = $device_topic['cmd_topic'];
                $new_device_topic->type = $device_topic['type'];
                $new_device_topic->save();
            }
        });
    }
}