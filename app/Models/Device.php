<?php


namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Device extends Model
{
    protected $table = 'devices';
    protected $casts = [
        'data' => 'json',
    ];

    public function equipmentInfo()
    {
        return $this->belongsTo(EquipmentInfo::class);
    }
    public function deviceTopics()
    {
        return $this->hasMany(DeviceTopic::class);
    }
}
