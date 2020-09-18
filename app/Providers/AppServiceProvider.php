<?php

namespace App\Providers;

use Illuminate\Database\Events\TransactionBeginning;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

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
                Log::info(
                    $query->sql,
                    [ 'bindings' => $query->bindings, 'time' => $query->time. 'ms']
                );
            }
        });
        Event::listen(TransactionBeginning::class, function ($event) {
            if($event->connection->transactionLevel() == 1){
                Log::info('START TRANSACTION');
            }
        });
        Event::listen(TransactionCommitted::class, function ($event) {
            if($event->connection->transactionLevel() == 1){
                Log::info('COMMIT');
            }
        });
        Event::listen(TransactionRolledBack::class, function ($event) {
            if($event->connection->transactionLevel() == 1){
                Log::info('ROLLBACK');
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
