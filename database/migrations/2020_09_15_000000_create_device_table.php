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
            $table->string('name');
            $table->string('topic')->unique();
            $table->string('cmd_topic')->unique();
            $table->integer('equipment_info_id')->nullable()->index();
            $table->string('tag_name')->unique()->default("null");
            $table->timestamps();
            $table->foreign('equipment_info_id')->references('id')->on('equipment_infos')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('devices');
    }
}
