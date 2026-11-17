import React, { useEffect, useState } from 'react';
import { Api } from '../../api';
import styles from './activity.module.scss';
import { displayRoomName } from './room-data';

interface IActivityEvent {
  id: number | string;
  room_id: number | null;
  device_name: string | null;
  event_type: 'alert' | 'command' | 'device_status' | string;
  title: string;
  message: string | null;
  created_at: string;
}

interface IOpenAlert extends IActivityEvent {}

interface IActivityProps {
  rooms: IRoom[];
}

type ActivityFilter = 'all' | 'alert' | 'command' | 'device_status';

const filterOptions: Array<{ id: ActivityFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'alert', label: 'Cảnh báo' },
  { id: 'command', label: 'Lệnh điều khiển' },
  { id: 'device_status', label: 'Thiết bị' },
];

export default function ActivityPage({ rooms }: IActivityProps): JSX.Element {
  const [events, setEvents] = useState<IActivityEvent[]>([]);
  const [openAlerts, setOpenAlerts] = useState<IOpenAlert[]>([]);
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    Api.fetchActivityEvents(100)
      .then(response => {
        if (!cancelled) {
          setEvents(response.events ?? []);
          setOpenAlerts(response.open_alerts ?? []);
          setError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [refreshCount]);

  const visibleEvents = filter === 'all'
    ? events
    : events.filter(event => event.event_type === filter);
  const visibleAlerts = filter === 'all' || filter === 'alert' ? openAlerts : [];

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Nhật ký &amp; cảnh báo</h1>
          <p>Lịch sử lệnh điều khiển, thay đổi thiết bị và cảnh báo cảm biến.</p>
        </div>
        <button className={styles.refreshButton} type="button" onClick={() => { setLoading(true); setRefreshCount(value => value + 1); }} disabled={loading}>
          <span aria-hidden="true">↻</span>{loading ? 'Đang tải…' : 'Làm mới'}
        </button>
      </header>

      <nav className={styles.filters} aria-label="Lọc nhật ký">
        {filterOptions.map(option => (
          <button
            key={option.id}
            type="button"
            className={filter === option.id ? styles.filterActive : ''}
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </button>
        ))}
      </nav>

      {error && <div className={styles.errorState} role="alert">Không tải được nhật ký. Hãy thử làm mới.</div>}
      {!error && visibleAlerts.length > 0 && (
        <section className={styles.openAlerts} aria-labelledby="open-alerts-title">
          <div className={styles.alertSectionHeading}>
            <h2 id="open-alerts-title">Cảnh báo đang mở</h2>
            <span>{visibleAlerts.length}</span>
          </div>
          {visibleAlerts.map(alert => {
            const room = rooms.find(item => String(item.id) === String(alert.room_id));
            return (
              <article className={styles.openAlertCard} key={alert.id}>
                <span className={styles.alertDot} aria-hidden="true" />
                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.message}</p>
                  <small>{room ? displayRoomName(room.name) : 'Toàn hệ thống'}{alert.device_name ? ` · ${alert.device_name}` : ''}</small>
                </div>
              </article>
            );
          })}
        </section>
      )}
      {!error && !loading && visibleEvents.length === 0 && visibleAlerts.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyMark} aria-hidden="true">✓</span>
          <strong>{filter === 'alert' ? 'Chưa có cảnh báo' : 'Chưa có hoạt động'}</strong>
          <p>Sự kiện sẽ xuất hiện ở đây khi thiết bị gửi trạng thái hoặc có lệnh điều khiển.</p>
        </div>
      ) : (visibleEvents.length > 0 || loading) && (
        <section className={styles.eventList} aria-label="Danh sách sự kiện" aria-busy={loading}>
          {visibleEvents.map(event => {
            const room = rooms.find(item => String(item.id) === String(event.room_id));
            const typeLabel = event.event_type === 'alert'
              ? 'Cảnh báo'
              : event.event_type === 'command'
                ? 'Điều khiển'
                : 'Thiết bị';
            const eventClass = event.event_type === 'alert'
              ? styles.eventAlert
              : event.event_type === 'command'
                ? styles.eventCommand
                : styles.eventDevice;

            return (
              <article className={styles.eventCard} key={event.id}>
                <span className={`${styles.eventMarker} ${eventClass}`} aria-hidden="true" />
                <div className={styles.eventContent}>
                  <div className={styles.eventHeading}>
                    <strong>{event.title}</strong>
                    <span className={`${styles.eventType} ${eventClass}`}>{typeLabel}</span>
                  </div>
                  <p>{event.message || event.device_name || 'Có thay đổi trạng thái thiết bị.'}</p>
                  <small>{room ? displayRoomName(room.name) : 'Toàn hệ thống'}{event.device_name ? ` · ${event.device_name}` : ''}</small>
                </div>
                <time dateTime={event.created_at}>{new Date(event.created_at).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}</time>
              </article>
            );
          })}
          {loading && <div className={styles.loadingState}>Đang tải nhật ký…</div>}
        </section>
      )}
    </div>
  );
}
