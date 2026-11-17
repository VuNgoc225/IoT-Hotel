import React, { useEffect, useState } from 'react';
import { Api } from '../../api';
import styles from './overview.module.scss';
import { displayRoomName, getEnvironmentReading } from './room-data';

interface IRoomOverview {
  room: IRoom;
  devices: IDevice[];
  error: boolean;
}

interface IOverviewProps {
  rooms: IRoom[];
  selectedRoomId: string;
  onSelectRoom: (roomId: string) => void;
  onOpenActivity: () => void;
}

export default function OverviewPage({ rooms, selectedRoomId, onSelectRoom, onOpenActivity }: IOverviewProps): JSX.Element {
  const [roomData, setRoomData] = useState<IRoomOverview[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const [offlineAfterMinutes, setOfflineAfterMinutes] = useState(5);

  useEffect(() => {
    let cancelled = false;

    async function loadRooms() {
      if (!rooms.length) {
        setRoomData([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(false);
      const [snapshots, settingsResponse] = await Promise.all([
        Promise.all(rooms.map(async room => {
        try {
          const response = await Api.fetchDevices(String(room.id));
          return { room, devices: response.devices ?? [], error: false };
        } catch (_error) {
          return { room, devices: [], error: true };
        }
        })),
        Api.fetchSystemSettings().catch(() => null),
      ]);

      if (!cancelled) {
        setRoomData(snapshots);
        setError(snapshots.some(snapshot => snapshot.error));
        setOfflineAfterMinutes(Number(settingsResponse?.settings?.alerts?.offline_after_minutes) || 5);
        setLoading(false);
      }
    }

    loadRooms();
    return () => { cancelled = true; };
  }, [rooms, refreshCount]);

  const sensorsAssigned = roomData.filter(item => getEnvironmentReading(item.devices).sensor).length;
  const roomsWithReadings = roomData.filter(item => {
    const reading = getEnvironmentReading(item.devices);
    return reading.temperature !== null || reading.humidity !== null;
  }).length;

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Tổng quan</h1>
          <p>Tình trạng phòng và số đo môi trường mới nhất.</p>
        </div>
        <button className={styles.refreshButton} type="button" onClick={() => setRefreshCount(value => value + 1)} disabled={loading}>
          <span aria-hidden="true">↻</span>{loading ? 'Đang tải…' : 'Làm mới'}
        </button>
      </header>

      <section className={styles.summaryGrid} aria-label="Tóm tắt hệ thống">
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Tổng số phòng</span>
          <strong>{rooms.length}</strong>
          <small>Phòng được quản lý</small>
        </article>
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Phòng có cảm biến</span>
          <strong>{loading && !roomData.length ? '—' : sensorsAssigned}</strong>
          <small>Dựa trên thiết bị đã gán</small>
        </article>
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Phòng có số đo</span>
          <strong>{loading && !roomData.length ? '—' : roomsWithReadings}</strong>
          <small>Nhiệt độ hoặc độ ẩm đã nhận</small>
        </article>
      </section>

      <section className={styles.roomsSection} aria-labelledby="overview-rooms-title">
        <div className={styles.sectionHeading}>
          <div>
            <h2 id="overview-rooms-title">Tình trạng từng phòng</h2>
            <p>Chọn phòng để xem chi tiết và điều khiển thiết bị.</p>
          </div>
          <button className={styles.textButton} type="button" onClick={onOpenActivity}>Xem nhật ký &amp; cảnh báo</button>
        </div>

        {error && <p className={styles.errorNotice} role="status">Không tải được dữ liệu của một số phòng. Thử làm mới để tải lại.</p>}
        {rooms.length === 0 ? (
          <div className={styles.emptyState}>Chưa có phòng nào được đồng bộ.</div>
        ) : (
          <div className={styles.roomGrid}>
            {roomData.map(item => {
              const environment = getEnvironmentReading(item.devices);
              const hasReading = environment.temperature !== null || environment.humidity !== null;
              const lastSeen = environment.sensor?.last_seen ? new Date(environment.sensor.last_seen) : null;
              const isOffline = !!lastSeen && Number.isFinite(lastSeen.getTime())
                && Date.now() - lastSeen.getTime() > offlineAfterMinutes * 60 * 1000;
              const isSelected = String(item.room.id) === selectedRoomId;
              const status = item.error
                ? 'Không tải được dữ liệu'
                : !environment.sensor
                  ? 'Chưa gán cảm biến'
                  : isOffline ? 'Mất kết nối'
                    : hasReading ? 'Đã nhận số đo' : 'Đang chờ dữ liệu';

              return (
                <button
                  key={item.room.id}
                  type="button"
                  className={`${styles.roomCard} ${isSelected ? styles.roomCardSelected : ''}`}
                  onClick={() => onSelectRoom(String(item.room.id))}
                >
                  <div className={styles.roomHeader}>
                    <span className={`${styles.statusDot} ${hasReading && !isOffline ? styles.statusDotReady : ''} ${item.error || isOffline ? styles.statusDotError : ''}`} />
                    <strong>{displayRoomName(item.room.name)}</strong>
                    <span className={styles.roomStatus}>{status}</span>
                  </div>
                  <div className={styles.measurements}>
                    <div>
                      <span>Nhiệt độ</span>
                      <strong>{environment.temperature === null ? '—' : `${environment.temperature.toFixed(1)} °C`}</strong>
                    </div>
                    <div>
                      <span>Độ ẩm</span>
                      <strong>{environment.humidity === null ? '—' : `${Math.round(environment.humidity)}%`}</strong>
                    </div>
                  </div>
                  {lastSeen && <small className={styles.lastSeen}>Nhận dữ liệu lúc {lastSeen.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</small>}
                  <small className={styles.deviceCount}>{item.devices.length} thiết bị đã gán</small>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
