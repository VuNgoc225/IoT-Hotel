<?php

namespace App\Providers;

use Illuminate\Support\Str;
use App\Services\MQTTClient;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;
use Illuminate\Database\Events\TransactionBeginning;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        $this->loadHelpers();

        $this->app->singleton('SingletonMQTTClient', function ($app) {
            return new MQTTClient(
              env('mqtt_client_id').'BackendWriteConnection'
            );
        });
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        DB::listen(function($query) {
            if(! Str::contains($query->sql, 'select * from `jobs` where `queue`'))
            {
                Log::channel('requests')->info(
                    $query->sql,
                    [ 'bindings' => $query->bindings, 'time' => $query->time. 'ms']
                );
            }
        });
        Event::listen(TransactionBeginning::class, function ($event) {
            if($event->connection->transactionLevel() == 1){
                Log::channel('requests')->info('START TRANSACTION');
            }
        });
        Event::listen(TransactionCommitted::class, function ($event) {
            if($event->connection->transactionLevel() == 0){
                Log::channel('requests')->info('COMMIT');
            }
        });
        Event::listen(TransactionRolledBack::class, function ($event) {
            if($event->connection->transactionLevel() == 0){
                Log::channel('requests')->info('ROLLBACK');
            }
        });
    }

    protected function loadHelpers()
    {
        foreach (glob(__DIR__ . '/../Helpers/*.php') as $filename) {
            require_once $filename;
        }
    }
}
