<?php
namespace App\Services;


use PhpAmqpLib\Connection\AMQPStreamConnection;

class RabbitMqClient{
    protected $host = '192.168.1.11';
    protected $port = 5672;
    protected $username = 'guest';
    protected $password = 'guest';

    public function start(){
        $connection = new AMQPStreamConnection($this->host, $this->port, $this->username, $this->password);
        $channel = $connection->channel();
        
        $channel->queue_declare('hello', false, false, false, false);
        
        echo " [*] Waiting for messages. To exit press CTRL+C\n";
        $channel->basic_consume('hello', '', false, true, false, false, "procMsgRabbit");

        while ($channel->is_consuming()) {
            $channel->wait();
        }

        $channel->close();
        $connection->close();
    }

    // public function callback($msg){
    //     echo ' [x] Received ', $msg->body, "\n";
    // }
}