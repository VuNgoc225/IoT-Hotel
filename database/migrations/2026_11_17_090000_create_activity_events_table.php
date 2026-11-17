<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateActivityEventsTable extends Migration
{
    public function up()
    {
        Schema::create('activity_events', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('room_id')->nullable();
            $table->unsignedBigInteger('device_id')->nullable();
            $table->string('device_name', 120)->nullable();
            $table->string('event_type', 32);
            $table->string('title', 120);
            $table->text('message')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();

            $table->index(['event_type', 'created_at']);
            $table->index(['room_id', 'created_at']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('activity_events');
    }
}
