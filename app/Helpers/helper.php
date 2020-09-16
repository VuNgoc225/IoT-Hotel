<?php

function pre_print($data, $exit=true){
    echo '<pre>';
    print_r($data);
    echo '<pre>';
    if($exit){
        die("");
    }
}
