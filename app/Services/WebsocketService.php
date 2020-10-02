<?php

namespace App\Services;

use App\Events\DeviceStatusUpdated;

class  WebsocketService
{

  public function __construct()
  {

  }

  /**
   * Execute the job.
   *
   * @return void
   */
  public function send($device_id, $stt_topic, $message)
  {
    event(new DeviceStatusUpdated($device_id, $stt_topic, $message));
  }
}
