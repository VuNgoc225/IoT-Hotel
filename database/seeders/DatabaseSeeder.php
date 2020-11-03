<?php

namespace Database\Seeders;

use App\Models\Device;
use App\Models\DeviceTopic;
use App\Models\Scenario;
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
                ["id" => 16, "equipment_info_id" => "3", "name" => "Air Condition", "tag_name" =>  "null 16", "type" => "air_condition"],
                ["id" => 17, "equipment_info_id" => "3", "name" => "Curtain", "tag_name" =>  "null 17", "type" => "curtain"],

                // heatpump
                ["id" => 18, "equipment_info_id" => "3", "name" => "Bath Room 01", "tag_name" =>  "null 18", "type" => "heatpump"],
                ["id" => 19, "equipment_info_id" => "3", "name" => "Bath Room 02", "tag_name" =>  "null 19", "type" => "heatpump"],
                ["id" => 20, "equipment_info_id" => "3", "name" => "Bath Room 03", "tag_name" =>  "null 20", "type" => "heatpump"],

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

                ["device_id" => 16, "stt_topic" => "showroom/air/onoff/stt", "cmd_topic" =>  "showroom/air/onoff/cmd", "type" => "boolean"],
                ["device_id" => 16, "stt_topic" => "showroom/air/mode/stt", "cmd_topic" =>  "showroom/air/mode/cmd", "type" => "air_condition_mode"],
                ["device_id" => 16, "stt_topic" => "showroom/air/temp/stt", "cmd_topic" =>  "showroom/air/temp/cmd", "type" => "integer_100"],
                ["device_id" => 16, "stt_topic" => "showroom/air/fan/stt", "cmd_topic" =>  "showroom/air/fan/cmd", "type" => "air_fan"],
                ["device_id" => 16, "stt_topic" => "showroom/air/temproom/stt", "cmd_topic" =>  "vali/media/pair/cmd", "type" => "air_temproom"],

                ["device_id" => 17, "stt_topic" => "", "cmd_topic" =>  "vali/curtain/close/cmd", "type" => "curtain_close"],
                ["device_id" => 17, "stt_topic" => "", "cmd_topic" =>  "vali/curtain/open/cmd", "type" => "curtain_open"],

                // heatpump
                ["device_id" => 18, "stt_topic" => "vali/heatpump/bathroom01/stt", "cmd_topic" =>  "vali/heatpump/bathroom01/cmd", "type" => "boolean"],
                ["device_id" => 19, "stt_topic" => "vali/heatpump/bathroom02/stt", "cmd_topic" =>  "vali/heatpump/bathroom02/cmd", "type" => "boolean"],
                ["device_id" => 20, "stt_topic" => "vali/heatpump/bathroom03/stt", "cmd_topic" =>  "vali/heatpump/bathroom03/cmd", "type" => "boolean"],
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

        DB::transaction(function () {
            $scenarios = [
                ['name' => 'Sleeping', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#71E0FF', 'icon' => 'icons/sleep.svg', 'group' => 'scenario-1', 'priority' => 1, 'equipment_info_id' => 3],
                ['name' => 'Relax', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#CFA3FF', 'icon' => 'icons/relax.svg', 'group' => 'scenario-1', 'priority' => 2, 'equipment_info_id' => 3],
                ['name' => 'Cinema', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#FFCBE2', 'icon' => 'icons/cinema.svg', 'group' => 'scenario-1', 'priority' => 3, 'equipment_info_id' => 3],
                ['name' => 'Clean Up', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#51E9DD', 'icon' => 'icons/clean-up.svg', 'equipment_info_id' => 3],
                ['name' => 'Emergency', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#FFE28A', 'icon' => 'icons/emergency.svg', 'equipment_info_id' => 3],
                ['name' => 'Do Not Disturb', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#F94646', 'icon' => 'icons/disturb.svg', 'equipment_info_id' => 3],

                ['name' => 'Open', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#71E0FF', 'icon' => 'icons/open.svg', 'group' => 'scenario-curtain', 'priority' => 1, 'equipment_info_id' => 3],
                ['name' => 'Close', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#71E0FF', 'icon' => 'icons/close.svg', 'group' => 'scenario-curtain', 'priority' => 2, 'equipment_info_id' => 3],
                ['name' => 'Stop', 'stt_topic' => '', 'cmd_topic' => '', 'color' => '#71E0FF', 'icon' => 'icons/stop.svg', 'group' => 'scenario-curtain', 'priority' => 3, 'equipment_info_id' => 3],
            ];
            foreach ($scenarios as $scenario) {
                $new_scenario = new Scenario();
                $new_scenario->name = $scenario['name'];
                $new_scenario->stt_topic = $scenario['stt_topic'];
                $new_scenario->cmd_topic = $scenario['cmd_topic'];
                $new_scenario->color = $scenario['color'];
                $new_scenario->icon = $scenario['icon'];
                if(isset($scenario['group'])){
                    $new_scenario->group = $scenario['group'];
                }
                if(isset($scenario['priority'])){
                    $new_scenario->priority = $scenario['priority'];
                }
                $new_scenario->equipment_info_id = $scenario['equipment_info_id'];
                $new_scenario->save();
            }
        });
    }
}
