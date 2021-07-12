<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;

class DeviceStatusUpdated implements ShouldBroadcast
{

  public $broadcastQueue = 'websocket';

  /**
   * Information about the shipping status update.
   *
   * @var string
   */
  public $device_id, $stt_topic, $message;

  public function __construct($device_id, $stt_topic, $message)
  {
    $this->device_id = $device_id;
    $this->stt_topic = $stt_topic;
    $this->message = $message;
  }


  public function broadcastOn()
  {
    return new Channel('private-Devices.'.$this->device_id);
  }

  public function broadcastWith()
  {
    return [
      "id" => $this->device_id,
      "stt_topic" => $this->stt_topic,
      "status" => $this->message,
    ];
  }

  // public function broadcastWhen()
  // {
  //   return $this->value > 100;
  // }

  public function broadcastAs()
  {
    return 'updated';
  }
}
