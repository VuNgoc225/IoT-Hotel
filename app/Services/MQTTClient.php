<?php

namespace App\Services;

use Exception;
use App\Models\DeviceTopic;
use App\Services\WebsocketService;
use PhpMqtt\Client\ConnectionSettings;
use PhpMqtt\Client\MqttClient as PhpMqttClient;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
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
    protected $server;
    protected $mqtt;
    protected $device_topics;
    protected $websocketService;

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

        $mqtt = $this->createClient(Log::channel('mqtt'));
        $this->connect($mqtt);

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
        $mqtt = $this->createClient(Log::channel('mqtt'));
        $this->connect($mqtt);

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
        $this->mqtt = $this->createClient(Log::channel('mqtt-listener'));

        if ($this->supportsAsyncSignals()) {
            pcntl_async_signals(true);

            pcntl_signal(SIGINT, function (int $signal, $info) {
                Log::channel('mqtt')->debug("terminated by SIGINT (SIGINT is sent via CTRL+C or CTRL+BREAK)");
                $this->mqtt->interrupt();
            });

            pcntl_signal(SIGTERM, function (int $signal, $info) {
                Log::channel('mqtt')->debug("terminated by SIGTERM (process be killed");
                $this->mqtt->interrupt();
            });
        }

        $this->connect($this->mqtt);
        $this->device_topics = DeviceTopic::all();
        $this->websocketService = new WebsocketService;
        echo "Start listening";

        $this->loop();
    }

    private function loop(){
        // Don't use local variable to avoid leak of memory
        try {
            foreach ($this->device_topics as $device_topic){
                $topicAddress = trim((string) $device_topic->topic_address);
                if ($topicAddress === '') {
                    continue;
                }

                $this->mqtt->subscribe($topicAddress, function ($topic, $message) use($device_topic) {
                    Redis::set($topic, $message);
                    $this->websocketService->send($device_topic->device_id, $topic, $message);
                    Log::channel('mqtt')->debug("topic: $topic, msg: $message");
                }, 0);
            }

            $this->mqtt->loop(true);
            $this->mqtt->disconnect();
            $this->sendNotificationEmail('Safety closed');

        } catch (DataTransferException $e) {
            // Start again on lost connection
            Log::channel('mqtt')->error("Reconnect to MQTT server");

            $this->connect($this->mqtt);
            $this->loop();
        } catch (Exception $e) {
            Log::channel('mqtt')->error("Mqtt listener exception: ".$e->getMessage());
            $this->sendNotificationEmail($e->getMessage());
            throw $e;
        }
    }

    private function supportsAsyncSignals()
    {
        return extension_loaded('pcntl');
    }

    private function createClient($logger)
    {
        return new PhpMqttClient(
            $this->server,
            (int) $this->port,
            $this->clientId,
            PhpMqttClient::MQTT_3_1_1,
            new \PhpMqtt\Client\Repositories\MemoryRepository(),
            $logger
        );
    }

    private function connect(PhpMqttClient $client)
    {
        $connectionSettings = (new ConnectionSettings())
            ->setUsername($this->username)
            ->setPassword($this->password);

        $client->connect($connectionSettings);
    }

    private function sendNotificationEmail($reason)
    {
        if(!blank(env('SYSTEM_ERROR_NOTIFICATION_EMAIL'))){

            Log::channel('mqtt')->debug("Connection closed");

            Mail::raw($reason, function ($message) {
                $message->from(env('MAIL_FROM_ADDRESS'), env('MAIL_FROM_NAME'));

                $message->to(env('SYSTEM_ERROR_NOTIFICATION_EMAIL'), 'Admin')->subject('MQTT listener down');
            });
        }
    }
}

