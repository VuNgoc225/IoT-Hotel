<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AuthenticationService;

class UserController extends Controller
{
    public function login(Request $request){
        $token =  (new AuthenticationService)->login($request->username, $request->password);
        return [
            'token' => $token,
            'time' => now()
        ];
    }

    public function rooms(Request $request){
        $rooms =  [];
        if(env('LOCAL_MODE')){
            $rooms =  [
                [
                    'id' => 1,
                    'name' => "Local",
                ]
            ];
        } else {
           $rooms =  (new AuthenticationService)->getEquipmentInfors($request->bearerToken())->rooms;
        }
        return [
            'rooms' => $rooms,
        ];
    }
}
