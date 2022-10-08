<?php
namespace App\Console\Commands;
use Illuminate\Console\Command;
use App\Models\Device;
use App\Models\DeviceTopic;
use Illuminate\Support\Facades\DB;

class CreateShowRoomData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'CreateShowRoomData';
    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';
    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }
    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        DB::transaction(function () {
            $devices = [
                ["id" => 150, "equipment_info_id" => "18", "name" => "Đèn trần", "tag_name" =>  "null 150", "type" => "bright_light"],
                ["id" => 151, "equipment_info_id" => "18", "name" => "Đèn ray", "tag_name" =>  "null 151", "type" => "bright_light"],
                ["id" => 152, "equipment_info_id" => "18", "name" => "Đèn chùm", "tag_name" =>  "null 152", "type" => "light"],
                ["id" => 153, "equipment_info_id" => "18", "name" => "Đèn đổi màu", "tag_name" =>  "null 153", "type" => "rgb_light"],
                ["id" => 154, "equipment_info_id" => "18", "name" => "Rèm cửa", "tag_name" =>  "null 154", "type" => "curtain"],
                ["id" => 155, "equipment_info_id" => "18", "name" => "Điều hòa", "tag_name" =>  "null 155", "type" => "air_condition"],
                // Temperature
                ["id" => 156, "equipment_info_id" => "18", "name" => "Nhiệt độ", "tag_name" =>  "null 156", "type" => "temperature"],

                ["id" => 157, "equipment_info_id" => "18", "name" => 'Khóa cửa', "tag_name" =>  "", "type" => "service", "data" => [
                    'color' => '#FFE28A',
                    'icon' => '/icons/emergency.svg',
                    'priority' => 1,
                ]],
            ];
            foreach ($devices as $device) {
                $newDevice = new Device();
                $newDevice->id = $device['id'];
                $newDevice->equipment_info_id = $device['equipment_info_id'];
                $newDevice->name = $device['name'];
                $newDevice->tag_name = $device['tag_name'];
                $newDevice->type = $device['type'];
                if(array_key_exists('data', $device)){
                    $newDevice->data = $device['data'];
                }
                $newDevice->saveOrFail();
            }
        });

        DB::transaction(function () {
            $device_topics = [
                ["device_id" => 150, "stt_topic" => "themansions/showroom/dentran/onoff/stt", "cmd_topic" =>  "themansions/showroom/dentran/onoff/cmd", "type" => "boolean"],
                ["device_id" => 150, "stt_topic" => "themansions/showroom/dentran/value/stt", "cmd_topic" =>  "themansions/showroom/dentran/value/cmd", "type" => "integer_100"],
                ["device_id" => 151, "stt_topic" => "themansions/showroom/denray/onoff/stt", "cmd_topic" =>  "themansions/showroom/denray/onoff/cmd", "type" => "boolean"],
                ["device_id" => 151, "stt_topic" => "themansions/showroom/denray/value/stt", "cmd_topic" =>  "themansions/showroom/denray/value/cmd", "type" => "integer_100"],
                ["device_id" => 152, "stt_topic" => "themansions/showroom/denchum/onoff/stt", "cmd_topic" =>  "themansions/showroom/denchum/onoff/cmd", "type" => "boolean"],

                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/red/onoff/stt", "cmd_topic" =>  "themansions/showroom/rgb/red/onoff/cmd", "type" => "boolean"],
                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/red/value/stt", "cmd_topic" =>  "themansions/showroom/rgb/red/value/cmd", "type" => "integer_red"],
                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/green/onoff/stt", "cmd_topic" =>  "themansions/showroom/rgb/green/onoff/cmd", "type" => "boolean"],
                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/green/value/stt", "cmd_topic" =>  "themansions/showroom/rgb/green/value/cmd", "type" => "integer_green"],
                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/blue/onoff/stt", "cmd_topic" =>  "themansions/showroom/rgb/blue/onoff/cmd", "type" => "boolean"],
                ["device_id" => 153, "stt_topic" => "themansions/showroom/rgb/blue/value/stt", "cmd_topic" =>  "themansions/showroom/rgb/blue/value/cmd", "type" => "integer_blue"],

                ["device_id" => 154, "stt_topic" => "", "cmd_topic" =>  "themansions/showroom/curtain/close/cmd", "type" => "curtain_close"],
                ["device_id" => 154, "stt_topic" => "", "cmd_topic" =>  "themansions/showroom/curtain/open/cmd", "type" => "curtain_open"],
                ["device_id" => 154, "stt_topic" => "", "cmd_topic" =>  "themansions/showroom/curtain/stop/cmd", "type" => "curtain_stop"],

                ["device_id" => 155, "stt_topic" => "themansions/showroom/ac/onoff/stt", "cmd_topic" =>  "themansions/showroom/ac/onoff/cmd", "type" => "boolean"],
                ["device_id" => 155, "stt_topic" => "themansions/showroom/ac/mode/stt", "cmd_topic" =>  "themansions/showroom/ac/mode/cmd", "type" => "air_condition_mode"],
                ["device_id" => 155, "stt_topic" => "themansions/showroom/ac/temp/stt", "cmd_topic" =>  "themansions/showroom/ac/temp/cmd", "type" => "integer_100"],
                ["device_id" => 155, "stt_topic" => "themansions/showroom/ac/fan/stt", "cmd_topic" =>  "themansions/showroom/ac/fan/cmd", "type" => "air_fan"],

                //temperature
                ["device_id" => 156, "stt_topic" => "themansions/showroom/ac/roomtemp/stt", "cmd_topic" =>  "", "type" => "integer_100"],

                // Scenarios
                ["device_id" => 157, "stt_topic" => "", "cmd_topic" =>  'themansions/showroom/smartlock/cmd', "type" => "boolean"],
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
