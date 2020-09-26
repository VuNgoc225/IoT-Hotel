<?php

function procMsgRabbit($msg) {
    echo ' [x] Received ', $msg->body, "\n";
};