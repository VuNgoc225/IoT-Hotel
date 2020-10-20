<?php


namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Scenario extends Model
{
    protected $table = 'scenarios';

    public function equipmentInfo()
    {
        return $this->belongsTo(EquipmentInfo::class);
    }
}
