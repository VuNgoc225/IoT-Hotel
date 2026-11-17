<?php

namespace App\Http\Controllers;

use App\Models\ActivityEvent;
use App\Models\Device;
use App\Models\SystemSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Redis;

class ActivityEventController extends Controller
{
    public function index(Request $request)
    {
        $limit = min(max((int) $request->query('limit', 100), 1), 200);
        $query = ActivityEvent::query()->orderByDesc('created_at')->orderByDesc('id');

        if ($request->filled('type')) {
            $query->where('event_type', $request->query('type'));
        }

        $offlineAfterMinutes = (int) SystemSetting::getValue('alerts.offline_after_minutes', 5);
        $cutoff = now()->subMinutes($offlineAfterMinutes);
        $openAlerts = Device::query()
            ->with('deviceTopics')
            ->whereHas('deviceType', function ($types) {
                $types->where('name', 'Temperature');
            })
            ->whereHas('deviceTopics', function ($topics) {
                $topics->where('topic_address', 'like', '%temproom%')
                    ->orWhere('topic_address', 'like', '%humidity%');
            })
            ->get()
            ->flatMap(function ($device) use ($cutoff, $offlineAfterMinutes) {
                $lastSeen = $device->device_last_seen
                    ? Carbon::parse($device->device_last_seen)
                    : null;
                $alerts = [];
                if (!$lastSeen || $lastSeen->lt($cutoff)) {
                    $hasNeverReported = !$lastSeen;
                    $alerts[] = [
                        'id' => 'sensor-alert-' . $device->id,
                        'room_id' => $device->equipment_info_id,
                        'device_name' => $device->name,
                        'event_type' => 'alert',
                        'title' => $hasNeverReported ? 'Chưa nhận dữ liệu cảm biến' : 'Cảm biến mất kết nối',
                        'message' => $hasNeverReported
                            ? 'Chưa ghi nhận bản tin nào từ cảm biến này.'
                            : 'Đã quá ' . $offlineAfterMinutes . ' phút kể từ lần nhận dữ liệu gần nhất.',
                        'created_at' => $lastSeen ?: $device->created_at,
                    ];
                    return $alerts;
                }

                foreach ($device->deviceTopics as $topic) {
                    $topicLower = strtolower($topic->topic_address);
                    $metric = strpos($topicLower, 'humidity') !== false
                        ? 'humidity'
                        : ((strpos($topicLower, 'temproom') !== false || strpos($topicLower, 'temperature') !== false) ? 'temperature' : null);
                    if (!$metric) {
                        continue;
                    }

                    $value = Redis::get($topic->topic_address);
                    $thresholdKey = $metric === 'temperature' ? 'alerts.temperature_max' : 'alerts.humidity_max';
                    $threshold = (float) SystemSetting::getValue($thresholdKey, $metric === 'temperature' ? 30 : 70);
                    if (is_numeric($value) && (float) $value > $threshold) {
                        $alerts[] = [
                            'id' => 'sensor-threshold-' . $device->id . '-' . $metric,
                            'room_id' => $device->equipment_info_id,
                            'device_name' => $device->name,
                            'event_type' => 'alert',
                            'title' => $metric === 'temperature' ? 'Nhiệt độ vượt ngưỡng' : 'Độ ẩm vượt ngưỡng',
                            'message' => 'Giá trị hiện tại ' . $value . ($metric === 'temperature' ? ' °C' : '%') . ', ngưỡng cảnh báo ' . $threshold . ($metric === 'temperature' ? ' °C' : '%') . '.',
                            'created_at' => $lastSeen,
                        ];
                    }
                }

                return $alerts;
            })
            ->filter()
            ->values();

        return response()->json([
            'events' => $query->limit($limit)->get(),
            'open_alerts' => $openAlerts,
        ]);
    }
}
