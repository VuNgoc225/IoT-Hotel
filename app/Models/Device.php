<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Device extends Model
{
    protected $table = 'devices';
    protected $casts = [
        'data' => 'json',
    ];
    protected $fillable = [
        'operator_code',
        'branch_code',
        'facility_code',
        'facility_building_info_id',
        'facility_area_info_id',
        'equipment_info_id',
        'name',
        'device_code',
        'device_type_id',
        'device_status',
        'device_last_seen',
        'is_using',
        'data',
        'modified_employee_id'
    ];

    public function equipmentInfo()
    {
        return $this->belongsTo(EquipmentInfo::class);
    }

    public function deviceTopics()
    {
        return $this->hasMany(DeviceTopic::class);
    }

    public function deviceType()
    {
        return $this->belongsTo(DeviceType::class);
    }
}
