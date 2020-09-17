<?php


namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Device extends Model
{
    protected $table = 'devices';

    public function equipmentInfo()
    {
        return $this->belongsTo(EquipmentInfo::class);
    }
}
