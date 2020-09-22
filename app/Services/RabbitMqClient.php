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

    public function receive_topic(){
        $connection = new AMQPStreamConnection($this->host, $this->port, $this->username, $this->password);
        $channel = $connection->channel();
        $channel->exchange_declare('topic_logs', 'topic', false, false, false);

        list($queue_name, ,) = $channel->queue_declare("", false, false, true, false);
        $binding_keys = ["#"];
        if (empty($binding_keys)) {
            file_put_contents('php://stderr', "Usage: $argv[0] [binding_key]\n");
            exit(1);
        }
        
        foreach ($binding_keys as $binding_key) {
            $channel->queue_bind($queue_name, 'topic_logs', $binding_key);
        }
        
        echo " [*] Waiting for logs. To exit press CTRL+C\n";
        
        $channel->basic_consume($queue_name, '', false, true, false, false, "procMsgRabbitTopic");
        
        while ($channel->is_consuming()) {
            $channel->wait();
        }
        
        $channel->close();
        $connection->close();
    }
}