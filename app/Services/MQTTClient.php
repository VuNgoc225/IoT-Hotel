<?php

namespace App\Services;

use App\Models\Device;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Bluerhinos\phpMQTT;
use Salman\Mqtt\MqttClass\Mqtt;
use function Webmozart\Assert\Tests\StaticAnalysis\null;


class  MQTTClient
{
    public function __construct()
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public static function perform($topic, $message)
    {
        $server = 'tailor.cloudmqtt.com';
        $port = 14345;
        $username = 'nckulfms';
        $password = 'B_AbE9I6sc2c';
        $client_id = 'clientId-nmDlsdP6Ztre';

        $mqtt = new phpMQTT($server, $port, $client_id);

        if ($mqtt->connect(true, NULL, $username, $password)) {
            $mqtt->publish($topic, $message, 0, true);
            $mqtt->close();
            Log::debug('MQTT connected and pulished');
            return true;
        } else {
            Log::debug('MQTT connect timeout');
            return false;
        }
    }

    public function start(){
        // return "haizz";
        $server = 'tailor.cloudmqtt.com';     // change if necessary
        $port = 14345;                     // change if necessary
        $username = 'nckulfms';                   // set your username
        $password = 'B_AbE9I6sc2c';                   // set your password
        $client_id = 'clientId-nmDlsdP6Ztr'; // make sure this is unique for connecting to sever - you could use uniqid()

        $mqtt = new phpMQTT($server, $port, $client_id);
        if(!$mqtt->connect(true, null, $username, $password)) {
            exit(1);
        }

        $mqtt->debug = true;

        $topics = [];
        Device::all()->each(function($device) use(&$topics, $mqtt){
            $topics[$device->topic] = array('qos' => 0, 'function' => 'procMsg');
            $mqtt->subscribe($topics, 0);

        });


        while($mqtt->proc()) {

        }

        $mqtt->close();
    }


}

