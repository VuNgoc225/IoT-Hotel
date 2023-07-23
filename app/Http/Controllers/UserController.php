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

    public function rooms(Request $request)
    {
        $rooms =  (new AuthenticationService)->getEquipmentInfors(config('app.pms_token'))->rooms;
        return [
            'rooms' => $rooms,
        ];
    }
}
