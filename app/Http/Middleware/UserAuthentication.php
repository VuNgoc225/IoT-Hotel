<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Log;
use App\Services\AuthenticationService;
use App\Exceptions\UnauthorizedException;

class UserAuthentication
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */

    public function handle($request, Closure $next)
    {
        $info = (new AuthenticationService)->getEquipmentInfors($request->bearerToken());
        $request->rooms = $info->rooms;
        $request->is_admin = $info->is_admin;
        return $next($request);
    }
}
