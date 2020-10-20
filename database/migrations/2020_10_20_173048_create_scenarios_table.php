<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateScenariosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('scenarios', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('stt_topic');
            $table->string('cmd_topic');
            $table->string('color');
            $table->string('icon');
            $table->string('group')->nullable();
            $table->integer('priority')->nullable();
            $table->timestamps();
            $table->integer('equipment_info_id')->nullable()->index();
            $table->foreign('equipment_info_id')->references('id')->on('equipment_infos')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('scenarios');
    }
}
