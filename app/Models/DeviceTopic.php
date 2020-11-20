<?php


namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class DeviceTopic extends Model
{
    protected $table = 'device_topics';

    public function device()
    {
        return $this->belongsTo(Device::class);
    }

    public static function roomIdByTopic($topic){
        return DeviceTopic::where('cmd_topic', $topic)->orWhere('stt_topic', $topic)
          ->first()->device->equipment_info_id ?? null;
    }
}
