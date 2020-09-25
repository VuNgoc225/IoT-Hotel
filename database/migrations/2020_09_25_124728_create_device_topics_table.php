<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDeviceTopicsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('device_topics', function (Blueprint $table) {
            $table->id();
            $table->string('stt_topic');
            $table->string('cmd_topic');
            $table->string('type');
            $table->unsignedBigInteger('device_id')->nullable()->index();
            // $table->foreign('device_id')->references('id')->on('devices')->onDelete('cascade');
            $table->foreign('device_id')->references('id')->on('devices')->onDelete('cascade');;
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('device_topics');
    }
}
