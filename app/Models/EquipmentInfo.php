<?php


namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class EquipmentInfo extends Model
{
    protected $table = 'equipment_infos';
    public function Device()
    {
        return $this->hasMany(Device::class);
    }
}
