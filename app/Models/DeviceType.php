<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DeviceType extends Model
{
    use HasFactory;

    protected $table = 'device_types';
    protected $fillable = [
        'operator_code',
        'branch_code',
        'facility_code',
        'name',
        'no_of_functions',
        'modified_employee_id'
    ];
}
