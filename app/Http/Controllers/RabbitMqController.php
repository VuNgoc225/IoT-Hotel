<?php
namespace App\Http\Controllers;

use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;

class RabbitMqController extends Controller{
    public function index(){
        $connection = new AMQPStreamConnection('192.168.1.11', 5672, 'guest', 'guest'); // ipv4 address
        $channel = $connection->channel();
        $channel->queue_declare('hello', false, false, false, false);

        $msg = new AMQPMessage('Hello World PHP library 1!');
        $channel->basic_publish($msg, '', 'hello');

        echo " [x] Sent 'Hello World PHP library'\n";

        $channel->close();
        $connection->close();
        return "hello mqtt";
    }

    public function get_message(){
        // $connection = new AMQPStreamConnection('192.168.1.11', 5672, 'guest', 'guest'); // ipv4 address
        // $channel = $connection->channel();
        // $channel->queue_declare('hello', false, false, false, false);

        // $msg = new AMQPMessage('Hello World PHP library!');
        // $channel->basic_publish($msg, '', 'hello');

        // echo " [x] Sent 'Hello World PHP library'\n";

        // $channel->close();
        // $connection->close();
        return "hello mqtt";
    }
} 