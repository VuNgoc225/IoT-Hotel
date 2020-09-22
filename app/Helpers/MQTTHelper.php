<?php

use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;

function procMsg($topic, $msg){
    Log::debug("topic: $topic, msg: $msg");
    Redis::set($topic, $msg);
    Log::debug("redis:" . Redis::get($topic));
}

function procMsgRabbit($msg) {
    echo ' [x] Received ', $msg->body, "\n";
};
function procMsgRabbitTopic($msg) {
    echo ' [x] ', $msg->delivery_info['routing_key'], ':', $msg->body, "\n";
};
