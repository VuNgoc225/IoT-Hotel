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
        $rooms = (new AuthenticationService)->getEquipmentInfors($request->bearerToken());
        $rooms = [['id' => 3]];
        $request->rooms = $rooms;
        return $next($request);
    }
}
