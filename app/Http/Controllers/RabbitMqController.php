<?php
namespace App\Http\Controllers;

use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;

class RabbitMqController extends Controller{
    public function index(){
        $connection = new AMQPStreamConnection('192.168.1.11', 5672, 'guest', 'guest'); // ipv4 address
        $channel = $connection->channel();
        $channel->queue_declare('hello', false, false, false, false);
        // date_default_timezone_set('Asia/Ho_Chi_Minh');
        $messge_str = 'Hello World PHP library at '. date("Y-m-d H:i:s");
        $msg = new AMQPMessage($messge_str);
        $channel->basic_publish($msg, '', 'hello');

        echo " [x] Sent $messge_str\n";

        $channel->close();
        $connection->close();
        return "";
    }

    public function emit_topic(){
        $connection = new AMQPStreamConnection('192.168.1.11', 5672, 'guest', 'guest'); // ipv4 address
        $channel = $connection->channel();
        $channel->exchange_declare('topic_logs', 'topic', false, false, false);
        $routing_key = 'anonymous.info';

        $data = "Emitting topic data hello world 4!";
        $msg = new AMQPMessage($data);

        $channel->basic_publish($msg, 'topic_logs', $routing_key);

        echo ' [x] Sent ', $routing_key, ':', $data, "\n";

        $channel->close();
        $connection->close();
        return "emit_topic";
    }
} 