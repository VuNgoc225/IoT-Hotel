<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;
use Guzzle\Http\Client;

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
}