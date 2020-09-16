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
                ["name" => "Light 1", "topic" => '/knx/light/light01/stt'],
                ["name" => "Light 2", "topic" => '/knx/light/light02/stt'],
                ["name" => "Light 3", "topic" => '/knx/light/light03/stt'],
                ["name" => "Light 4", "topic" => '/knx/light/light04/stt'],
                ["name" => "Light 5", "topic" => '/knx/light/light05/stt'],
            ];
            foreach ($devices as $device) {
                $newDevice = new Device();
                $newDevice->name = $device['name'];
                $newDevice->topic = $device['topic'];
                $newDevice->save();
            }
        });
    }
}
