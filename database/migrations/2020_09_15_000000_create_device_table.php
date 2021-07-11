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
            $table->integer('equipment_info_id')->nullable()->index();
            $table->string('tag_name')->nullable();
            $table->string('type');
            $table->json('data')->nullable();
            $table->timestamps();
            // $table->foreign('equipment_info_id')->references('id')->on('equipment_infos')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('devices');
    }
}
