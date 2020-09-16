<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IRidiumController;
use Illuminate\Support\Facades\Redis;
/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});
Route::get('iridium', [IRidiumController::class, 'index']);
Route::get('mqtt', [IRidiumController::class, 'mqtt']);
Route::get('/redis', function () {
    $app = Redis::get("test");
    pre_print($app);
});
