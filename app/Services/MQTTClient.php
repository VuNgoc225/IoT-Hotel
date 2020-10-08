<?php

namespace App\Services;

use App\Models\Device;
use App\Models\DeviceTopic;
use Illuminate\Support\Str;
use App\Services\WebsocketService;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;
use PhpMqtt\Client\Exceptions\DataTransferException;

class  MQTTClient
{
    protected $client;
    protected $host = null;
    protected $username = null;
    protected $cert_file = null;
    protected $password = null;
    protected $port = null;
    protected $debug = null;
    protected $qos = 0;
    protected $retain = 0;
    private $clientId;

    public function __construct($clientId)
    {
        $this->server    = config('mqtt.host');
        $this->port      = config('mqtt.host');
        $this->username  = config('mqtt.username');
        $this->password  = config('mqtt.password');
        $this->cert_file = config('mqtt.certfile');
        $this->port      = config('mqtt.port');
        $this->debug     = config('mqtt.debug');
        $this->qos       = config('mqtt.qos');
        $this->retain    = config('mqtt.retain');
        $this->clientId  = $clientId;

        $mqtt = new \PhpMqtt\Client\MQTTClient(
            config('mqtt.host'),
            config('mqtt.port'),
            $this->clientId,
            null,
            new \PhpMqtt\Client\Repositories\MemoryRepository(),
            Log::channel('mqtt')
        );
        $mqtt->connect();

        $this->mqtt = $mqtt;
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function public($topic, $message, $qos = 0)
    {
        $this->mqtt->publish($topic, $message, $qos);
    }

    public function getStatus($topics)
    {
        $mqtt = new \PhpMqtt\Client\MQTTClient(
            $this->server,
            $this->port,
            $this->clientId,
            null,
            new \PhpMqtt\Client\Repositories\MemoryRepository(),
            Log::channel('mqtt')
        );

        $mqtt->connect();

        $result = [];
        foreach ($topics as $topic) {
            $mqtt->subscribe($topic, function ($topic, $message) use(&$result, $mqtt, $topics){
                Log::channel('mqtt')->debug("topic: $topic, msg: $message");
                $result[$topic] = $message;

                if(count($result) == count($topics)){
                    $mqtt->interrupt();
                }
            });
        }

        $mqtt->loop(true);

        return $result;
    }

    public function start(){
        try {
            $mqtt = new \PhpMqtt\Client\MQTTClient(
                $this->server,
                $this->port,
                $this->clientId,
                null,
                new \PhpMqtt\Client\Repositories\MemoryRepository(),
                Log::channel('mqtt-listener')
            );

            $mqtt->connect();

            $device_topics = DeviceTopic::all();
            $websocketService = new WebsocketService;

            foreach ($device_topics as $device_topic){
                $mqtt->subscribe($device_topic->stt_topic, function ($topic, $message) use($device_topic, $websocketService) {
                    Redis::set($topic, $message);
                    $websocketService->send($device_topic->device_id, $topic, $message);
                    Log::channel('mqtt')->debug("topic: $topic, msg: $message");
                }, 0);
            }
            $mqtt->loop(true);
            $mqtt->close();
        } catch (DataTransferException $e) {
            // Start again on lost connection
            Log::channel('mqtt')->debug("Reconnect to MQTT server");
            $this->start();
        }
    }
}

