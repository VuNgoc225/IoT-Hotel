<?php

namespace App\Http\Controllers;

use App\Models\SystemSetting;
use Illuminate\Http\Request;

class SystemSettingsController extends Controller
{
    public function show()
    {
        return response()->json(['settings' => $this->currentSettings()]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'mqtt.host' => 'required|string|max:255',
            'mqtt.port' => 'required|integer|between:1,65535',
            'modbus.host' => 'nullable|string|max:255',
            'modbus.port' => 'required|integer|between:1,65535',
            'modbus.unit_id' => 'required|integer|between:1,247',
            'alerts.temperature_max' => 'required|numeric|between:-20,80',
            'alerts.humidity_max' => 'required|numeric|between:0,100',
            'alerts.offline_after_minutes' => 'required|integer|between:1,1440',
        ]);

        foreach ([
            'mqtt.host',
            'mqtt.port',
            'modbus.host',
            'modbus.port',
            'modbus.unit_id',
            'alerts.temperature_max',
            'alerts.humidity_max',
            'alerts.offline_after_minutes',
        ] as $key) {
            $value = data_get($validated, $key);
            if ($key === 'modbus.host' && blank($value)) {
                $value = '';
            }
            SystemSetting::setValue($key, $value);
        }

        return response()->json([
            'settings' => $this->currentSettings(),
            'message' => 'Đã lưu cài đặt.',
        ]);
    }

    private function currentSettings()
    {
        return [
            'mqtt' => [
                'host' => SystemSetting::getValue('mqtt.host', config('mqtt.host')),
                'port' => (int) SystemSetting::getValue('mqtt.port', config('mqtt.port')),
                'credentials_configured' => filled(config('mqtt.username')) && filled(config('mqtt.password')),
            ],
            'modbus' => [
                'host' => SystemSetting::getValue('modbus.host', ''),
                'port' => (int) SystemSetting::getValue('modbus.port', 502),
                'unit_id' => (int) SystemSetting::getValue('modbus.unit_id', 1),
                'driver_available' => false,
            ],
            'alerts' => [
                'temperature_max' => (float) SystemSetting::getValue('alerts.temperature_max', 30),
                'humidity_max' => (float) SystemSetting::getValue('alerts.humidity_max', 70),
                'offline_after_minutes' => (int) SystemSetting::getValue('alerts.offline_after_minutes', 5),
            ],
        ];
    }
}
