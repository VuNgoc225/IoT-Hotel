<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDeviceTopicParamsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('device_topic_params', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('device_topic_id');
            $table->string('function_name');
            $table->string('parameter', 30);
            $table->string('descriptions')->nullable();
            $table->unsignedBigInteger('modified_employee_id');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('device_topic_params');
    }
}
