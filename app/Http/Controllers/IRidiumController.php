<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;
use Guzzle\Http\Client;
// use Mqtt;
use Bluerhinos\phpMQTT;
use App\Jobs\MqttJob;
use Carbon\Carbon;

class IRidiumController extends Controller
{
    /**
     * Get cookies from iridium server
     *
     * @param
     * @return cookies
     */
    public function index()
    {
        $response = Http::asForm()->withOptions([
            'allow_redirects' => false,
        ])->post('http://10.2.40.62:8888/html/login', [ // ipv4 address
            'Password' => '2',
            'name' => 'authform',
            'Login' => 'admin'
        ]);

        $res_headers_cookie = isset($response->headers()["Set-Cookie"]) ? $response->headers()["Set-Cookie"][0] : '';

        $re = '/(?<=\ir-session-id=)(.*?)(?=\;)/m';
        preg_match_all($re, $res_headers_cookie, $matches, PREG_SET_ORDER, 0);
        if(count($matches)){
            return $matches[0][0];
        }else{
            return "";
        }
    }

    // public function mqtt(){
    //     $topic = "testtopic/01";
    //     $message = "dnos-laravel";
    //     $client_id = "clientId-nmDlsdP6Ztr";

    //     $server   = 'some-broker.example.com';
    //     $port     = 1883;
    //     $clientId = 'test-publisher';

    //     $mqtt = new \PhpMqtt\Client\MQTTClient($server, $port, $clientId);
    //     $mqtt->connect();
    //     $mqtt->publish('php-mqtt/client/test', 'Hello World!', 0);
    //     $mqtt->close();
    // }

    public function mqtt()
    {
        $server = 'tailor.cloudmqtt.com';     // change if necessary
        $port = 14345;                     // change if necessary
        $username = 'nckulfms';                   // set your username
        $password = 'B_AbE9I6sc2c';                   // set your password
        $client_id = 'clientId-nmDlsdP6Ztr'; // make sure this is unique for connecting to sever - you could use uniqid()

        $mqtt = new phpMQTT($server, $port, $client_id);

        if ($mqtt->connect(true, NULL, $username, $password)) {
            $mqtt->publish('testtopic/01', 'Hello World! at ' . date('r'), 0, false);
            $mqtt->close();
            return "Connected";
        } else {
            return "Time out!\n";
        }
    }
    public function mqtt_subscrible_to_topic(){
        // return "haizz";
        $server = 'tailor.cloudmqtt.com';     // change if necessary
        $port = 14345;                     // change if necessary
        $username = 'nckulfms';                   // set your username
        $password = 'B_AbE9I6sc2c';                   // set your password
        $client_id = 'clientId-nmDlsdP6Ztr'; // make sure this is unique for connecting to sever - you could use uniqid()

        $mqtt = new phpMQTT($server, $port, $client_id);
        if(!$mqtt->connect(true, NULL, $username, $password)) {
            exit(1);
        }

        $mqtt->debug = true;

        $topics['testtopic/01'] = array('qos' => 0, 'function' => 'procMsg');
        $mqtt->subscribe($topics, 0);

        while($mqtt->proc()) {

        }

        $mqtt->close();
    }
    function procMsg($topic, $msg){
        echo "dnos\n";
    }

    public function sub_and_wait(){
        $server = 'tailor.cloudmqtt.com';     // change if necessary
        $port = 14345;                     // change if necessary
        $username = 'nckulfms';                   // set your username
        $password = 'B_AbE9I6sc2c';                   // set your password
        $client_id = 'clientId-nmDlsdP6Ztr'; // make sure this is unique for connecting to sever - you could use uniqid()

        $mqtt = new phpMQTT($server, $port, $client_id);
        if(!$mqtt->connect(true, NULL, $username, $password)) {
            exit(1);
        }
        $mqtt->debug = true;
        echo $mqtt->subscribeAndWaitForMessage('testtopic/01', 0);

        $mqtt->close();
    }
    // public function mqtt_subscrible_to_topic()
    // {
    //     // var_dump("1");
    //     // return "Subscrible";
    //     $topic = "testtopic/01";
    //     $client_id = "clientId-nmDlsdP6Ztr-1";
    //     $rs = "";
    //     // $rs = Mqtt::ConnectAndSubscribe($topic, function($topic, $msg){
    //     //     // echo "Msg Received: \n";
    //     //     // echo "Topic: {$topic}\n\n";
    //     //     // echo "\t$msg\n\n";
    //     // });
    //     var_dump($rs);
    //     return "Subscrible";
    // }

    public function heathcheck()
    {
        return json_encode("{status: ok}");
    }
}
