<?php

namespace Database\Seeders;

use App\Models\Device;
use App\Models\DeviceTopic;
use App\Models\DeviceTopicParam;
use App\Models\DeviceType;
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
        Device::truncate();
        DeviceType::truncate();
        DeviceTopicParam::truncate();
        DeviceTopic::truncate();

        DeviceType::create([
            'id' => 1,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Light',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 2,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Bright Light',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 3,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Rgb Light',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 4,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Media Player',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 5,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Air Condition',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 6,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Curtain',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 7,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Heatpump',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 8,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Temperature',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 9,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Scenario',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);
        DeviceType::create([
            'id' => 10,
            'operator_code' => 'the_mansion',
            'branch_code' => 'the_mansion',
            'facility_code' => 'hotel',
            'name' => 'Service',
            'no_of_functions' => 2,
            'modified_employee_id' => 10
        ]);

        DB::transaction(function () {
            $devices = [
                ["id" => 1, "equipment_info_id" => "1", "name" => "Light 01", "tag_name" =>  "KNX.Light 01", "type" => "1"],
                ["id" => 2, "equipment_info_id" => "1", "name" => "Light 02", "tag_name" =>  "KNX.Light 02", "type" => "1"],
                ["id" => 3, "equipment_info_id" => "1", "name" => "Light 03", "tag_name" =>  "KNX.Light 03", "type" => "1"],
                ["id" => 4, "equipment_info_id" => "1", "name" => "Light 04", "tag_name" =>  "KNX.Light 04", "type" => "1"],
                ["id" => 5, "equipment_info_id" => "1", "name" => "Light 05", "tag_name" =>  "KNX.Light 05", "type" => "1"],

                ["id" => 6, "equipment_info_id" => "5", "name" => "Light 01", "tag_name" =>  "null 01", "type" => "1"],
                ["id" => 7, "equipment_info_id" => "5", "name" => "Light 02", "tag_name" =>  "null 02", "type" => "1"],
                ["id" => 8, "equipment_info_id" => "5", "name" => "Light 03", "tag_name" =>  "null 03", "type" => "1"],
                ["id" => 9, "equipment_info_id" => "5", "name" => "Light 04 - Bright Light", "tag_name" =>  "null 05", "type" => "2"],

                ["id" => 10, "equipment_info_id" => "8", "name" => "Light 01 Onoff", "tag_name" =>  "null 07", "type" => "1"],
                ["id" => 11, "equipment_info_id" => "8", "name" => "Light 02 Onoff", "tag_name" =>  "null 08", "type" => "1"],
                ["id" => 12, "equipment_info_id" => "8", "name" => "Light 03 Onoff", "tag_name" =>  "null 09", "type" => "1"],
                ["id" => 13, "equipment_info_id" => "8", "name" => "Light 04 - Bright Light", "tag_name" =>  "null 10", "type" => "2"],
                ["id" => 14, "equipment_info_id" => "8", "name" => "Light 05 - RGB Light", "tag_name" =>  "null 11", "type" => "3"],

                ["id" => 15, "equipment_info_id" => "8", "name" => "Media player", "tag_name" =>  "null 15", "type" => "4"],
                ["id" => 16, "equipment_info_id" => "8", "name" => "Air Condition", "tag_name" =>  "null 16", "type" => "5"],
                ["id" => 17, "equipment_info_id" => "8", "name" => "Curtain", "tag_name" =>  "null 17", "type" => "6"],

                // heatpump
                ["id" => 18, "equipment_info_id" => "8", "name" => "Bath Room 01", "tag_name" =>  "null 18", "type" => "7"],
                ["id" => 19, "equipment_info_id" => "8", "name" => "Bath Room 02", "tag_name" =>  "null 19", "type" => "7"],
                ["id" => 20, "equipment_info_id" => "8", "name" => "Bath Room 03", "tag_name" =>  "null 20", "type" => "7"],

                // Temperature
                ["id" => 21, "equipment_info_id" => "8", "name" => "Temperature", "tag_name" =>  "null 21", "type" => "8"],

                //Scenarios

                ["id" => 101, "equipment_info_id" => "8", "name" => 'Sleeping', "tag_name" =>  "", "type" => "9", "data" => [
                    'color' => '#71E0FF',
                    'icon' => '/icons/sleep.svg',
                    'priority' => 1,
                ]],
                ["id" => 102, "equipment_info_id" => "8", "name" => 'Relax', "tag_name" =>  "", "type" => "9", "data" => [
                    'color' => '#CFA3FF',
                    'icon' => '/icons/relax.svg',
                    'priority' => 2,
                ]],
                ["id" => 103, "equipment_info_id" => "8", "name" => 'Cinema', "tag_name" =>  "", "type" => "9", "data" => [
                    'color' => '#FFCBE2',
                    'icon' => '/icons/cinema.svg',
                    'priority' => 3,
                ]],
                ["id" => 104, "equipment_info_id" => "8", "name" => 'Clean Up', "tag_name" =>  "", "type" => "10", "data" => [
                    'color' => '#51E9DD',
                    'icon' => '/icons/clean-up.svg',
                    'priority' => 1,
                ]],
                ["id" => 105, "equipment_info_id" => "8", "name" => 'Emergency', "tag_name" =>  "", "type" => "10", "data" => [
                    'color' => '#FFE28A',
                    'icon' => '/icons/emergency.svg',
                    'priority' => 2,
                ]],
                ["id" => 106, "equipment_info_id" => "8", "name" => 'Do Not Disturb', "tag_name" =>  "", "type" => "10", "data" => [
                    'color' => '#F94646',
                    'icon' => '/icons/disturb.svg',
                    'priority' => 3,
                ]],
            ];
            foreach ($devices as $device) {
                $newDevice = new Device();
                $newDevice->id = $device['id'];
                $newDevice->equipment_info_id = $device['equipment_info_id'];
                $newDevice->name = $device['name'];
                $newDevice->device_code = $device['tag_name'];
                $newDevice->device_type_id = $device['type'];
                $newDevice->operator_code = 'the_mansion';
                $newDevice->branch_code = 'the_mansion';
                $newDevice->facility_code = 'hotel';
                $newDevice->modified_employee_id = 10;

                if(array_key_exists('data', $device)){
                    $newDevice->data = $device['data'];
                }
                $newDevice->saveOrFail();
            }
        });

        DB::transaction(function () {
            $device_topics = [
                ["device_id" => 1, "stt_topic" => "/knx/light/light01/stt", "cmd_topic" =>  "/knx/light/light01/cmd", "type" => "boolean"],
                ["device_id" => 2, "stt_topic" => "/knx/light/light02/stt", "cmd_topic" =>  "/knx/light/light02/cmd", "type" => "boolean"],
                ["device_id" => 3, "stt_topic" => "/knx/light/light03/stt", "cmd_topic" =>  "/knx/light/light03/cmd", "type" => "boolean"],
                ["device_id" => 4, "stt_topic" => "/knx/light/light04/stt", "cmd_topic" =>  "/knx/light/light04/cmd", "type" => "boolean"],
                ["device_id" => 5, "stt_topic" => "/knx/light/light05/stt", "cmd_topic" =>  "/knx/light/light05/cmd", "type" => "boolean"],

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
                ["device_id" => 17, "stt_topic" => "", "cmd_topic" =>  "vali/curtain/stop/cmd", "type" => "curtain_stop"],

                // heatpump
                ["device_id" => 18, "stt_topic" => "vali/heatpump/bathroom01/stt", "cmd_topic" =>  "vali/heatpump/bathroom01/cmd", "type" => "boolean"],
                ["device_id" => 19, "stt_topic" => "vali/heatpump/bathroom02/stt", "cmd_topic" =>  "vali/heatpump/bathroom02/cmd", "type" => "boolean"],
                ["device_id" => 20, "stt_topic" => "vali/heatpump/bathroom03/stt", "cmd_topic" =>  "vali/heatpump/bathroom03/cmd", "type" => "boolean"],

                //temperature
                ["device_id" => 21, "stt_topic" => "showroom/air/temproom/stt", "cmd_topic" =>  "", "type" => "integer_100"],

                // Scenarios

                ["device_id" => 101, "stt_topic" => "", "cmd_topic" =>  'vali/scenarios/sleeping/cmd', "type" => "boolean"],
                ["device_id" => 102, "stt_topic" => "", "cmd_topic" =>  'vali/scenarios/relax/cmd', "type" => "boolean"],
                ["device_id" => 103, "stt_topic" => "", "cmd_topic" =>  'vali/scenarios/cinema/cmd', "type" => "boolean"],
                ["device_id" => 104, "stt_topic" => "vali/services/makeuproom/stt", "cmd_topic" =>  'vali/services/makeuproom/cmd', "type" => "boolean"],
                ["device_id" => 105, "stt_topic" => "vali/services/emergency/stt", "cmd_topic" =>  'vali/services/emergency/cmd', "type" => "boolean"],
                ["device_id" => 106, "stt_topic" => "vali/services/donotdisturb/stt", "cmd_topic" =>  'vali/services/donotdisturb/cmd', "type" => "boolean"],
            ];
            foreach ($device_topics as $device_topic) {
                $deviceTopic = DeviceTopic::create([
                    'device_id' => $device_topic['device_id'],
                    'topic_address' => $device_topic['stt_topic'],
                    'modified_employee_id' => 10,
                    'topic_kind' => 1
                ]);

                DeviceTopicParam::create([
                    'device_topic_id' => $deviceTopic->id,
                    'function_name' => $device_topic['stt_topic'],
                    'parameter' => $device_topic['type'],
                    'modified_employee_id' => 10
                ]);

                $deviceTopic = DeviceTopic::create([
                    'device_id' => $device_topic['device_id'],
                    'topic_address' => $device_topic['cmd_topic'],
                    'modified_employee_id' => 10,
                    'topic_kind' => 2
                ]);

                DeviceTopicParam::create([
                    'device_topic_id' => $deviceTopic->id,
                    'function_name' => $device_topic['cmd_topic'],
                    'parameter' => $device_topic['type'],
                    'modified_employee_id' => 10
                ]);
            }
        });
    }
}
