<?php
namespace App\Http\Controllers;
use App\Models\Scenario;
use Illuminate\Http\Request;

class ScenariosController extends Controller{
  public function index(Request $request){
    $equipment_info_id = $request->get('equipment_info_id');

    $scenarios = Scenario::where('equipment_info_id', $equipment_info_id)->get();

    return $scenarios;
  }
}