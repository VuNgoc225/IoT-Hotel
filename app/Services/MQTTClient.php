<?php

namespace App\Services;

use App\Models\Device;
use Illuminate\Support\Facades\Log;
use Bluerhinos\phpMQTT;


class  MQTTClient
{
    private static $mqtt = null;
    protected $client;
    protected $host = null;
    protected $username = null;
    protected $cert_file = null;
    protected $password = null;
    protected $port = null;
    protected $debug = null;
    protected $qos = 0;
    protected $retain = 0;
    private $client_id;

    public function __construct()
    {
        $this->server = config('mqtt.host');
        $this->port = config('mqtt.host');
        $this->username  = config('mqtt.username');
        $this->password  = config('mqtt.password');
        $this->cert_file = config('mqtt.certfile');
        $this->port      = config('mqtt.port');
        $this->debug     = config('mqtt.debug');
        $this->qos       = config('mqtt.qos');
        $this->retain    = config('mqtt.retain');
        $this->client_id = config('mqtt.clientId');

        if (self::$mqtt == null)
        {
            self::$mqtt = new phpMQTT($this->server, $this->port, $this->client_id);
            if (self::$mqtt->connect(true, NULL, $this->username, $this->password)) {
                self::$mqtt->debug = $this->debug;
                Log::debug('MQTT connected and pulished');
            } else {
                Log::debug('MQTT connect timeout');
            }
        }
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public static function perform($topic, $message)
    {
        self::$mqtt->publish($topic, $message, 0, true);
        self::$mqtt->close();
    }

    public function start_rabbit(){
        $topics = [];
        $topics["amq/topic"] = array('qos' => 0, 'function' => 'procMsg');
            self::$mqtt->subscribe($topics, 0);
        while(self::$mqtt->proc()) {

        }
        self::$mqtt->close();
    }

    public function start(){
        $topics = [];
        $devices = Device::all();
        foreach ($devices as $device){
            $topics[$device->topic] = array('qos' => 0, 'function' => 'procMsg');
            self::$mqtt->subscribe($topics, 0);
        }
        while(self::$mqtt->proc()) {

        }
        self::$mqtt->close();
    }
}

