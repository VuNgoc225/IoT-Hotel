<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DeviceTopicParam extends Model
{
    use HasFactory;

    protected $table = 'device_topic_params';
    protected $fillable = [
        'device_topic_id',
        'function_name',
        'parameter',
        'descriptions',
        'modified_employee_id'
    ];
}
