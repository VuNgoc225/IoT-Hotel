<?php
namespace App\Console\Commands;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Symfony\Component\Process\Process;

class BackgroundServer extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'server:start';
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

    private $processMQTT, $processSocket;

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
        // https://symfony.com/doc/current/components/process.html
        $this->runSocket();
        $this->runMQTT();

        while (true) {
            if (!$this->processMQTT->isRunning()) {
               $this->processMQTT->stop();
               $this->runMQTT();
            }

            if (!$this->processSocket->isRunning()) {
               $this->processSocket->stop();
               $this->runSocket();
            }

            sleep(1);
        }
    }

    private function runMQTT(){
        $this->processMQTT = Process::fromShellCommandline("php artisan mqtt:listen >> storage/logs/mqtt-listener-standard.log");
        $this->processMQTT->start(function($type, $buffer){
            if (Process::ERR === $type) {
                Log::error($buffer);
            } else {
                Log::info($buffer);
            }
        });
    }

    private function runSocket(){
        $this->processSocket = Process::fromShellCommandline("php artisan reverb:start --host=0.0.0.0 --port=6001 >> storage/logs/websocket-standard.log");
        $this->processSocket->start(function($type, $buffer){
            if (Process::ERR === $type) {
                Log::error($buffer);
            } else {
                Log::info($buffer);
            }
        });
    }
}
