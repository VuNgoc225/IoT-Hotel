<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use \Illuminate\Database\Migrations\Migration;

class CreateDeviceTable extends Migration
{
    public function up()
    {
        Schema::create('devices', function (Blueprint $table) {
            $table->id();
            $table->string('operator_code', 30);
            $table->string('branch_code', 30);
            $table->string('facility_code', 30);
            $table->unsignedInteger('facility_building_info_id')->nullable();
            $table->unsignedInteger('facility_area_info_id')->nullable();
            $table->unsignedInteger('equipment_info_id')->nullable();
            $table->string('name', 50);
            $table->string('device_code', 30);
            $table->unsignedInteger('device_type_id');
            $table->unsignedSmallInteger('device_status');
            $table->dateTime('device_last_seen')->nullable();
            $table->unsignedSmallInteger('is_using');
            $table->unsignedBigInteger('modified_employee_id');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down()
    {
        Schema::dropIfExists('devices');
    }
}
