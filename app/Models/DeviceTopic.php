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
        return DeviceTopic::where('cmd_topic', $topic)->orWhere('stt_topic', $topic)->get()->map(function($device_topic){
            return $device_topic->device->equipment_info_id ?? null;
          })->unique()->toArray();
    }
}
