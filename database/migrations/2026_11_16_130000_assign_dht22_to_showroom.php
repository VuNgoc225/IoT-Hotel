<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class AssignDht22ToShowroom extends Migration
{
    private const DEVICE_ID = 21;
    private const PREVIOUS_ROOM_ID = 8;
    private const SHOWROOM_ROOM_ID = 18;
    private const TEMPERATURE_TOPIC = 'showroom/air/temproom/stt';

    public function up()
    {
        if (!Schema::hasTable('devices') || !Schema::hasTable('device_topics')) {
            return;
        }

        $isDht22 = DB::table('devices')
            ->where('id', self::DEVICE_ID)
            ->where('name', 'Temperature')
            ->whereExists(function ($query) {
                $query->select(DB::raw(1))
                    ->from('device_topics')
                    ->whereColumn('device_topics.device_id', 'devices.id')
                    ->where('device_topics.topic_address', self::TEMPERATURE_TOPIC);
            })
            ->exists();

        if ($isDht22) {
            DB::table('devices')
                ->where('id', self::DEVICE_ID)
                ->update([
                    'equipment_info_id' => self::SHOWROOM_ROOM_ID,
                    'updated_at' => date('Y-m-d H:i:s'),
                ]);
        }
    }

    public function down()
    {
        if (!Schema::hasTable('devices')) {
            return;
        }

        DB::table('devices')
            ->where('id', self::DEVICE_ID)
            ->where('equipment_info_id', self::SHOWROOM_ROOM_ID)
            ->update([
                'equipment_info_id' => self::PREVIOUS_ROOM_ID,
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
    }
}
