<?php
namespace App\Console\Commands;
use App\Services\MQTTClient;
use Illuminate\Console\Command;

class MQTTListener extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'mqtt:listen';
    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';
    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }
    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        (new MQTTClient(env('mqtt_client_id').'BackendListenerConnection'))->start();
    }
}
