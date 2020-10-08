<?php
namespace App\Http\Middleware;
use Closure;
use Illuminate\Support\Facades\Log;
class Logging
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    const FILTERS = [
        'password' => '[Filtered]',
        'passwordConfirmation' => '[Filtered]',
        'passwordToken' => '[Filtered]',
        'transferToken' => '[Filtered]',
    ];
    public function handle($request, Closure $next)
    {
        Log::channel('requests')->info($request->method());
        Log::channel('requests')->info($request->fullUrl());
        Log::channel('requests')->info($request->ip());
        Log::channel('requests')->info($request->header());
        $input = $request->all();
        foreach (self::FILTERS as $key => $value) {
            if(isset($input[$key])){
                $input[$key] = $value;
            }
        }
        Log::channel('requests')->info($input);
        return $next($request);
    }
    public function terminate($request, $response)
    {
        Log::channel('requests')->info($response);
    }
}
