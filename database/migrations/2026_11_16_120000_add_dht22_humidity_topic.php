<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class AddDht22HumidityTopic extends Migration
{
    private const DEVICE_ID = 21;
    private const TOPIC = 'showroom/air/humidity/stt';

    public function up()
    {
        if (!Schema::hasTable('devices') || !Schema::hasTable('device_topics') || !Schema::hasTable('device_topic_params')) {
            return;
        }

        foreach ([
            ['devices', 'id'],
            ['device_topics', 'device_id'],
            ['device_topics', 'topic_kind'],
            ['device_topics', 'topic_address'],
            ['device_topic_params', 'device_topic_id'],
            ['device_topic_params', 'function_name'],
            ['device_topic_params', 'parameter'],
        ] as $column) {
            if (!Schema::hasColumn($column[0], $column[1])) {
                return;
            }
        }

        if (!DB::table('devices')->where('id', self::DEVICE_ID)->exists()) {
            return;
        }

        $topicExists = DB::table('device_topics')
            ->where('device_id', self::DEVICE_ID)
            ->where('topic_kind', 1)
            ->where('topic_address', self::TOPIC)
            ->exists();

        if ($topicExists) {
            return;
        }

        $now = date('Y-m-d H:i:s');
        $topicId = DB::table('device_topics')->insertGetId([
            'topic_kind' => 1,
            'device_id' => self::DEVICE_ID,
            'topic_address' => self::TOPIC,
            'modified_employee_id' => 10,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('device_topic_params')->insert([
            'device_topic_id' => $topicId,
            'function_name' => self::TOPIC,
            'parameter' => 'integer_100',
            'modified_employee_id' => 10,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }

    public function down()
    {
        if (!Schema::hasTable('device_topic_params') || !Schema::hasTable('device_topics')) {
            return;
        }

        $topicIds = DB::table('device_topic_params')
            ->where('function_name', self::TOPIC)
            ->pluck('device_topic_id');

        if ($topicIds->isEmpty()) {
            return;
        }

        DB::table('device_topic_params')->whereIn('device_topic_id', $topicIds)->delete();
        DB::table('device_topics')->whereIn('id', $topicIds)->delete();
    }
}
