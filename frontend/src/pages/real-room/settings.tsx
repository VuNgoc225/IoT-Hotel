import React, { useEffect, useState } from 'react';
import { Api } from '../../api';
import styles from './settings.module.scss';

interface ISettings {
  mqtt: { host: string; port: number; credentials_configured: boolean };
  modbus: { host: string; port: number; unit_id: number; driver_available: boolean };
  alerts: { temperature_max: number; humidity_max: number; offline_after_minutes: number };
}

const defaults: ISettings = {
  mqtt: { host: '', port: 1883, credentials_configured: false },
  modbus: { host: '', port: 502, unit_id: 1, driver_available: false },
  alerts: { temperature_max: 30, humidity_max: 70, offline_after_minutes: 5 },
};

export default function SettingsPage(): JSX.Element {
  const [settings, setSettings] = useState<ISettings>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    Api.fetchSystemSettings()
      .then(response => setSettings(response.settings ?? defaults))
      .catch(() => setError('Không tải được cài đặt hiện tại.'))
      .finally(() => setLoading(false));
  }, []);

  function updateSetting(section: keyof ISettings, field: string, value: string | number) {
    setSettings(current => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
    setMessage('');
  }

  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const response = await Api.saveSystemSettings(settings);
      setSettings(response.settings);
      setMessage('Đã lưu cài đặt. Thay đổi máy chủ MQTT có hiệu lực sau khi khởi động lại dịch vụ backend.');
    } catch (saveError: any) {
      const validationErrors = saveError?.response?.data?.errors;
      setError(validationErrors
        ? 'Một số giá trị chưa hợp lệ. Kiểm tra địa chỉ máy chủ, cổng và ngưỡng cảnh báo.'
        : 'Không lưu được cài đặt. Hãy thử lại.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className={styles.loading} role="status">Đang tải cài đặt…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Cài đặt</h1>
          <p>Cấu hình kết nối và ngưỡng cảnh báo cho hệ thống.</p>
        </div>
        <span className={styles.savedIndicator}><span />Cài đặt hệ thống</span>
      </header>

      <form onSubmit={saveSettings}>
        <div className={styles.settingsGrid}>
          <section className={styles.settingsCard} aria-labelledby="mqtt-settings-title">
            <div className={styles.cardHeading}>
              <span className={styles.cardIcon}>MQ</span>
              <div>
                <h2 id="mqtt-settings-title">MQTT Broker</h2>
                <p>Kết nối giữa ứng dụng, thiết bị và RabbitMQ.</p>
              </div>
            </div>
            <div className={styles.fields}>
              <label>
                <span>Máy chủ</span>
                <input value={settings.mqtt.host} onChange={event => updateSetting('mqtt', 'host', event.target.value)} required autoComplete="off" />
              </label>
              <label>
                <span>Cổng</span>
                <input type="number" min="1" max="65535" value={settings.mqtt.port} onChange={event => updateSetting('mqtt', 'port', Number(event.target.value))} required />
              </label>
            </div>
            <div className={styles.infoRow}>
              <span>Xác thực MQTT</span>
              <strong>{settings.mqtt.credentials_configured ? 'Đã cấu hình trong môi trường máy chủ' : 'Chưa cấu hình thông tin đăng nhập'}</strong>
            </div>
            <p className={styles.note}>Mật khẩu không hiển thị hoặc lưu trên trang này. Sau khi đổi máy chủ/cổng, khởi động lại backend để MQTT listener kết nối lại.</p>
          </section>

          <section className={styles.settingsCard} aria-labelledby="modbus-settings-title">
            <div className={styles.cardHeading}>
              <span className={styles.cardIcon}>MB</span>
              <div>
                <h2 id="modbus-settings-title">Modbus TCP</h2>
                <p>Thông tin kết nối thiết bị Greenotek.</p>
              </div>
            </div>
            <div className={styles.fields}>
              <label className={styles.fieldWide}>
                <span>Địa chỉ IP hoặc tên máy chủ</span>
                <input value={settings.modbus.host} onChange={event => updateSetting('modbus', 'host', event.target.value)} placeholder="Ví dụ: 192.168.1.50" autoComplete="off" />
              </label>
              <label>
                <span>Cổng TCP</span>
                <input type="number" min="1" max="65535" value={settings.modbus.port} onChange={event => updateSetting('modbus', 'port', Number(event.target.value))} required />
              </label>
              <label>
                <span>Unit ID</span>
                <input type="number" min="1" max="247" value={settings.modbus.unit_id} onChange={event => updateSetting('modbus', 'unit_id', Number(event.target.value))} required />
              </label>
            </div>
            <div className={styles.statusNote}>
              <strong>{settings.modbus.driver_available ? 'Đã tích hợp' : 'Chưa kết nối'}</strong>
              <span>Ứng dụng hiện chưa có driver Modbus để đọc/ghi thanh ghi. Các thông tin này được lưu làm cấu hình kết nối; cần bản đồ thanh ghi đúng của Greenotek trước khi vận hành.</span>
            </div>
          </section>

          <section className={styles.settingsCard} aria-labelledby="alert-settings-title">
            <div className={styles.cardHeading}>
              <span className={styles.cardIcon}>!</span>
              <div>
                <h2 id="alert-settings-title">Ngưỡng cảnh báo</h2>
                <p>Tạo cảnh báo khi số đo vượt các ngưỡng này.</p>
              </div>
            </div>
            <div className={styles.fields}>
              <label>
                <span>Nhiệt độ tối đa (°C)</span>
                <input type="number" min="-20" max="80" step="0.1" value={settings.alerts.temperature_max} onChange={event => updateSetting('alerts', 'temperature_max', Number(event.target.value))} required />
              </label>
              <label>
                <span>Độ ẩm tối đa (%)</span>
                <input type="number" min="0" max="100" step="1" value={settings.alerts.humidity_max} onChange={event => updateSetting('alerts', 'humidity_max', Number(event.target.value))} required />
              </label>
              <label className={styles.fieldWide}>
                <span>Cảnh báo mất dữ liệu sau (phút)</span>
                <input type="number" min="1" max="1440" step="1" value={settings.alerts.offline_after_minutes} onChange={event => updateSetting('alerts', 'offline_after_minutes', Number(event.target.value))} required />
              </label>
            </div>
            <p className={styles.note}>Cảnh báo nhiệt độ/độ ẩm được ghi khi cảm biến gửi số đo vượt ngưỡng. Trạng thái mất dữ liệu được tính theo thời gian nhận gần nhất.</p>
          </section>
        </div>

        {error && <p className={styles.errorMessage} role="alert">{error}</p>}
        {message && <p className={styles.successMessage} role="status">{message}</p>}
        <div className={styles.formActions}>
          <button type="submit" disabled={saving}>{saving ? 'Đang lưu…' : 'Lưu cài đặt'}</button>
        </div>
      </form>
    </div>
  );
}
