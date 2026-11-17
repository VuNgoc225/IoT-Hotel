import React from 'react';
import { connect } from 'react-redux';
import { Accordion } from '../../components/shared/accordion';
import WebSocket from '../../components/WebSocket/WebSocket';
import { FETCH_DEVICES, FETCH_ROOMS } from '../../actionTypes';
import * as constants from '../../constants';
import styles from './index.module.scss';
import BrightLight from './bright-light';
import OnOffLight from './light-on-off';
import RgbLight from './rgb-light';
import { AirCondition } from './air-condition';
import { Curtain } from './curtain';
import { Scenario } from './scenario';
import { Media } from './media';
import { MediaProvider } from '../../context/media-context';
import Service from './service';
import { displayRoomName, getEnvironmentReading } from './room-data';
import OverviewPage from './overview';
import ActivityPage from './activity';
import SettingsPage from './settings';

type AppPage = 'overview' | 'room' | 'activity' | 'settings';

interface IRealRoomProps {
  loading: boolean;
  rooms?: Array<IRoom>;
  devices?: Array<IDevice>;
  fetchDevices?: (roomId: string) => void;
  fetchRooms?: () => void;
}

interface ISensorHistory {
  temperature: number[];
  humidity: number[];
}

interface IRealRoomState {
  room_id: string | null;
  sidebarCollapsed: boolean;
  sidebarOpen: boolean;
  notificationsOpen: boolean;
  activePage: AppPage;
  sensorHistory: ISensorHistory;
  lastReadingAt: number | null;
}

interface IControlSection {
  id: string;
  title: string;
  content: JSX.Element;
}

type IconName =
  | 'menu'
  | 'grid'
  | 'home'
  | 'settings'
  | 'bell'
  | 'chevron'
  | 'thermometer'
  | 'drop'
  | 'sensor'
  | 'bulb'
  | 'activity'
  | 'refresh';

function Icon({ name, size = 20 }: { name: IconName; size?: number }): JSX.Element {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'menu':
      return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
    case 'grid':
      return <svg {...common}><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.3" /><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.3" /><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.3" /><rect x="14" y="14" width="6.5" height="6.5" rx="1.3" /></svg>;
    case 'home':
      return <svg {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>;
    case 'settings':
      return <svg {...common}><circle cx="12" cy="12" r="3.2" /><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.6 2.6l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.6-2.6l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.6-2.6l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z" transform="translate(1 1) scale(.91)" /></svg>;
    case 'bell':
      return <svg {...common}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></svg>;
    case 'chevron':
      return <svg {...common}><path d="m7 10 5 5 5-5" /></svg>;
    case 'thermometer':
      return <svg {...common}><path d="M14 14.8V5a3 3 0 0 0-6 0v9.8a5 5 0 1 0 6 0Z" /><path d="M11 11v6" /></svg>;
    case 'drop':
      return <svg {...common}><path d="M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12Z" /></svg>;
    case 'sensor':
      return <svg {...common}><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m14 0h3M2 15h3m14 0h3" /></svg>;
    case 'bulb':
      return <svg {...common}><path d="M9 18h6M10 22h4M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.2-1.3 2.5h-4.4c-.1-1.3-.5-1.9-1.3-2.5Z" /></svg>;
    case 'activity':
      return <svg {...common}><path d="M3 12h4l2.2-6 4.2 12 2.1-6H21" /></svg>;
    case 'refresh':
      return <svg {...common}><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 11.6-2.2L20 12M4 12l2.9 5.2A7 7 0 0 0 18.5 15" /></svg>;
    default:
      return <svg {...common} />;
  }
}

function LoadingIndicator(): JSX.Element {
  return (
    <main className={styles.loadingScreen} role="status" aria-live="polite">
      <span className={styles.loadingMark} aria-hidden="true" />
      <span>Đang tải thiết bị trong phòng…</span>
    </main>
  );
}

function getReadingLabel(value: number | null, metric: 'temperature' | 'humidity'): string {
  if (value === null) return 'Đang chờ dữ liệu';
  if (metric === 'temperature') {
    return value < 18 ? 'Mát' : value <= 27 ? 'Dễ chịu' : 'Nóng';
  }
  return value < 35 ? 'Khô' : value <= 60 ? 'Lý tưởng' : 'Ẩm cao';
}

function formatReading(value: number | null, metric: 'temperature' | 'humidity'): string {
  if (value === null) return metric === 'temperature' ? '--.-' : '--';
  return metric === 'temperature' ? value.toFixed(1) : String(Math.round(value));
}

function Sparkline({ values, label }: { values: number[]; label: string }): JSX.Element {
  const points = values.slice(-24);
  if (points.length < 2) {
    return (
      <div className={styles.chartPlaceholder} role="img" aria-label={`${label}: đang thu thập dữ liệu trực tiếp`}>
        <span>{points.length ? 'Đang thu thập dữ liệu' : 'Đang chờ dữ liệu'}</span>
        <span className={styles.chartPlaceholderLine} />
      </div>
    );
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const spread = max - min || 1;
  const coordinates = points.map((value, index) => {
    const x = (index / (points.length - 1)) * 320;
    const y = 38 - ((value - min) / spread) * 28;
    return `${x},${y}`;
  });
  const line = coordinates.join(' ');
  const area = `0,44 ${line} 320,44`;

  return (
    <svg className={styles.sparkline} viewBox="0 0 320 46" role="img" aria-label={`${label}: xu hướng của ${points.length} lần đo`}>
      <polygon points={area} className={styles.sparklineFill} />
      <polyline points={line} className={styles.sparklineLine} />
    </svg>
  );
}

function MetricCard({
  title,
  metric,
  value,
  history,
}: {
  title: string;
  metric: 'temperature' | 'humidity';
  value: number | null;
  history: number[];
}): JSX.Element {
  const isTemperature = metric === 'temperature';
  const unit = isTemperature ? '°C' : '%';
  const position = value === null
    ? null
    : Math.max(0, Math.min(100, isTemperature ? ((value - 10) / 30) * 100 : value));

  return (
    <article className={styles.metricCard} aria-label={`Số đo ${title}`}>
      <div className={styles.metricHeader}>
        <div className={styles.metricTitle}>
          <span className={styles.metricIcon}>
            <Icon name={isTemperature ? 'thermometer' : 'drop'} size={20} />
          </span>
          <h3>{title}</h3>
        </div>
        <span className={`${styles.metricBadge} ${value === null ? styles.metricBadgeWaiting : ''}`}>
          {getReadingLabel(value, metric)}
        </span>
      </div>

      <div className={styles.metricValue} aria-live="polite">
        <span>{formatReading(value, metric)}</span>
        {value !== null && <small>{unit}</small>}
      </div>

      <div className={`${styles.metricTrack} ${isTemperature ? styles.temperatureTrack : styles.humidityTrack}`} aria-label={position === null ? 'Chưa có giá trị hiện tại' : `Giá trị hiện tại ở mức ${Math.round(position)}% của thang đo`}>
        {position !== null && <span className={styles.metricMarker} style={{ left: `${position}%` }} />}
      </div>
      <div className={styles.metricScale}>
        <span>{isTemperature ? '10°' : '0%'}</span>
        <span>{isTemperature ? 'Dễ chịu 22–27°' : 'Lý tưởng 40–60%'}</span>
        <span>{isTemperature ? '40°' : '100%'}</span>
      </div>

      <div className={styles.chartWrap}>
        <Sparkline values={history} label={title} />
        <div className={styles.chartLabels}>
          <span>{history.length > 1 ? 'Đầu phiên' : 'Xu hướng trực tiếp'}</span>
          <span>Hiện tại</span>
        </div>
      </div>
    </article>
  );
}

class RealRoom extends React.Component<IRealRoomProps, IRealRoomState> {
  state: IRealRoomState = {
    room_id: localStorage.getItem(constants.EQUIPMENT_INFO_ID),
    sidebarCollapsed: false,
    sidebarOpen: false,
    notificationsOpen: false,
    activePage: 'overview',
    sensorHistory: { temperature: [], humidity: [] },
    lastReadingAt: null,
  };

  componentDidMount() {
    this.props.fetchRooms?.();
  }

  componentDidUpdate(prevProps: IRealRoomProps) {
    const current = getEnvironmentReading(this.props.devices ?? []);
    const previous = getEnvironmentReading(prevProps.devices ?? []);
    const activeRoom = this.props.rooms?.find(room => String(room.id) === String(this.state.room_id))
      ?? this.props.rooms?.[0];
    const sensorBelongsToRoom = current.sensor
      ? String(current.sensor.equipment_info_id) === String(activeRoom?.id)
      : false;
    const temperatureChanged = sensorBelongsToRoom && current.temperature !== null
      && (current.temperature !== previous.temperature || this.state.sensorHistory.temperature.length === 0);
    const humidityChanged = sensorBelongsToRoom && current.humidity !== null
      && (current.humidity !== previous.humidity || this.state.sensorHistory.humidity.length === 0);

    if (temperatureChanged || humidityChanged) {
      this.setState(state => ({
        sensorHistory: {
          temperature: temperatureChanged
            ? [...state.sensorHistory.temperature, current.temperature as number].slice(-24)
            : state.sensorHistory.temperature,
          humidity: humidityChanged
            ? [...state.sensorHistory.humidity, current.humidity as number].slice(-24)
            : state.sensorHistory.humidity,
        },
        lastReadingAt: Date.now(),
      }));
    }
  }

  selectRoom = (roomId: string) => {
    localStorage.setItem(constants.EQUIPMENT_INFO_ID, roomId);
    this.setState({
      room_id: roomId,
      activePage: 'room',
      sidebarOpen: false,
      notificationsOpen: false,
      sensorHistory: { temperature: [], humidity: [] },
      lastReadingAt: null,
    });
    this.props.fetchDevices?.(roomId);
  };

  navigateTo = (activePage: AppPage) => {
    this.setState({ activePage, sidebarOpen: false, notificationsOpen: false });
  };

  toggleSidebar = () => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      this.setState(state => ({ sidebarOpen: !state.sidebarOpen }));
      return;
    }
    this.setState(state => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  };

  refreshReadings = () => {
    const roomId = this.props.rooms?.find(room => String(room.id) === String(this.state.room_id))?.id
      ?? this.props.rooms?.[0]?.id;
    if (roomId !== undefined) this.props.fetchDevices?.(String(roomId));
  };

  render(): JSX.Element {
    const rooms = this.props.rooms ?? [];
    const devices = this.props.devices ?? [];
    const selectedRoom = rooms.find(room => String(room.id) === String(this.state.room_id)) ?? rooms[0];
    const selectedRoomId = selectedRoom ? String(selectedRoom.id) : '';
    const environment = getEnvironmentReading(devices);
    const hasReading = environment.temperature !== null || environment.humidity !== null;

    if (this.props.loading && !rooms.length) return <LoadingIndicator />;

    const scenarios = devices
      .filter(device => constants.SCENARIOS.includes(device.type))
      .map(getScenarioLayout);
    const services = devices
      .filter(device => constants.SERVICES.includes(device.type))
      .map(getServiceLayout);
    const lights = devices
      .filter(device => constants.LIGHTS.includes(device.type))
      .map(getLightsLayout);
    const airConditioners = devices
      .filter(device => device.type === constants.AIR_CONDITION)
      .map(getDeviceAirCondition);
    const curtains = devices
      .filter(device => constants.CURTAINS.includes(device.type))
      .map(getCurtainLayout);
    const mediaPlayers = devices
      .filter(device => device.type === constants.MEDIA_PLAYER)
      .map(getDeviceMedia);
    const controlSections: IControlSection[] = [];

    if (scenarios.length || services.length) {
      controlSections.push({
        id: 'scenarios',
        title: 'Kịch bản và dịch vụ',
        content: <div className={styles.deviceCollection}>{scenarios}{services}</div>,
      });
    }
    if (lights.length) {
      controlSections.push({
        id: 'lighting',
        title: 'Đèn chiếu sáng',
        content: <div className={styles.deviceCollection}>{lights}</div>,
      });
    }
    if (airConditioners.length) {
      controlSections.push({
        id: 'climate',
        title: 'Điều hòa',
        content: <div className={styles.deviceCollection}>{airConditioners}</div>,
      });
    }
    if (curtains.length) {
      controlSections.push({
        id: 'curtains',
        title: 'Rèm cửa',
        content: <div className={styles.deviceCollection}>{curtains}</div>,
      });
    }
    if (mediaPlayers.length) {
      controlSections.push({
        id: 'audio',
        title: 'Âm thanh và giải trí',
        content: <div className={styles.deviceCollection}>{mediaPlayers}</div>,
      });
    }

    const sidebarClassName = [
      styles.sidebar,
      this.state.sidebarCollapsed ? styles.sidebarCollapsed : '',
      this.state.sidebarOpen ? styles.sidebarOpen : '',
    ].filter(Boolean).join(' ');
    const sensorStatus = !environment.sensor
      ? 'Chưa gán cảm biến'
      : hasReading ? 'Cảm biến đang hoạt động' : 'Đang chờ dữ liệu';
    const notificationMessage = !environment.sensor
      ? `${displayRoomName(selectedRoom?.name)} chưa được gán cảm biến môi trường.`
      : hasReading
        ? `Đã nhận số đo DHT22 mới nhất${this.state.lastReadingAt ? ` lúc ${new Date(this.state.lastReadingAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}` : ''}.`
        : 'Cảm biến DHT22 đã được gán. Đang chờ dữ liệu đầu tiên.';
    const appShellClassName = [
      styles.appShell,
      this.state.sidebarCollapsed ? styles.shellCollapsed : '',
    ].filter(Boolean).join(' ');

    return (
      <div className={appShellClassName}>
        <aside className={sidebarClassName} aria-label="Điều hướng chính">
          <div className={styles.sidebarBrand}>
            <span className={styles.brandMark} aria-hidden="true">M</span>
            <span className={styles.brandName}>The Mansions</span>
          </div>

          <nav className={styles.navigation}>
            <button
              type="button"
              className={`${styles.navItem} ${this.state.activePage === 'overview' ? styles.navItemActive : ''}`}
              aria-current={this.state.activePage === 'overview' ? 'page' : undefined}
              onClick={() => this.navigateTo('overview')}
            >
              <Icon name="grid" /><span>Tổng quan</span>
            </button>
            <button
              type="button"
              className={`${styles.navItem} ${this.state.activePage === 'room' ? styles.navItemActive : ''}`}
              aria-current={this.state.activePage === 'room' ? 'page' : undefined}
              onClick={() => this.navigateTo('room')}
            >
              <Icon name="home" /><span>Điều khiển phòng</span>
            </button>
            <button
              type="button"
              className={`${styles.navItem} ${this.state.activePage === 'activity' ? styles.navItemActive : ''}`}
              aria-current={this.state.activePage === 'activity' ? 'page' : undefined}
              onClick={() => this.navigateTo('activity')}
            >
              <Icon name="activity" /><span>Nhật ký &amp; cảnh báo</span>
            </button>
            <button
              type="button"
              className={`${styles.navItem} ${this.state.activePage === 'settings' ? styles.navItemActive : ''}`}
              aria-current={this.state.activePage === 'settings' ? 'page' : undefined}
              onClick={() => this.navigateTo('settings')}
            >
              <Icon name="settings" /><span>Cài đặt</span>
            </button>
          </nav>

          <div className={styles.sidebarFooter}>
            <strong>The Mansions</strong>
            <span>Quản lý khách sạn thông minh</span>
          </div>
        </aside>

        {this.state.sidebarOpen && (
          <button
            type="button"
            className={styles.mobileScrim}
            aria-label="Đóng thanh điều hướng"
            onClick={() => this.setState({ sidebarOpen: false })}
          />
        )}

        <div className={`${styles.workspace} ${this.state.sidebarCollapsed ? styles.workspaceCollapsed : ''}`}>
          <WebSocket deviceIds={devices.map(device => device.id)} />
          <header className={styles.topbar}>
            <button type="button" className={styles.menuButton} aria-label="Bật hoặc thu gọn thanh điều hướng" onClick={this.toggleSidebar}>
              <Icon name="menu" size={21} />
            </button>

            <div className={styles.topbarActions}>
              <div className={styles.notificationWrap}>
                <button
                  type="button"
                  className={`${styles.iconButton} ${this.state.notificationsOpen ? styles.iconButtonActive : ''}`}
                  aria-label="Thông báo cảm biến"
                  aria-expanded={this.state.notificationsOpen}
                  onClick={() => this.setState(state => ({ notificationsOpen: !state.notificationsOpen }))}
                >
                  <Icon name="bell" size={20} />
                  {!hasReading && environment.sensor && <span className={styles.notificationDot} />}
                </button>
                {this.state.notificationsOpen && (
                  <div className={styles.notificationPopover} role="status">
                    <strong>Cập nhật cảm biến</strong>
                    <p>{notificationMessage}</p>
                  </div>
                )}
              </div>
              <span className={styles.languageBadge} aria-label="Ngôn ngữ: Tiếng Việt">
                <span className={styles.languageInitials}>VN</span>
                <Icon name="chevron" size={15} />
              </span>
            </div>
          </header>

          <main className={styles.page}>
            {this.state.activePage === 'overview' && (
              <OverviewPage
                rooms={rooms}
                selectedRoomId={selectedRoomId}
                onSelectRoom={this.selectRoom}
                onOpenActivity={() => this.navigateTo('activity')}
              />
            )}
            {this.state.activePage === 'activity' && <ActivityPage rooms={rooms} />}
            {this.state.activePage === 'settings' && <SettingsPage />}
            {this.state.activePage === 'room' && <>
            <section className={styles.pageHeading} aria-labelledby="room-control-title">
              <div>
                <h1 id="room-control-title">Điều khiển phòng</h1>
                <p>Theo dõi môi trường và điều khiển thiết bị trong phòng.</p>
              </div>
              <div className={styles.pageHeadingActions}>
                <div className={styles.systemStatus} role="status">
                  <span className={styles.systemStatusDot} />
                  {rooms.length ? 'Hệ thống sẵn sàng' : 'Đang kết nối'}
                </div>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={this.refreshReadings}
                  aria-label="Làm mới số đo"
                >
                  <Icon name="refresh" size={16} /> Làm mới số đo
                </button>
              </div>
            </section>

            <nav className={styles.roomTabs} aria-label="Chọn phòng">
              {rooms.map(room => {
                const active = String(room.id) === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    className={`${styles.roomTab} ${active ? styles.roomTabActive : ''}`}
                    aria-pressed={active}
                    onClick={() => this.selectRoom(String(room.id))}
                  >
                    <span className={`${styles.roomDot} ${active && hasReading ? styles.roomDotReady : ''} ${active && environment.sensor && !hasReading ? styles.roomDotWaiting : ''}`} />
                    <span className={styles.roomTabText}>
                      <strong>{displayRoomName(room.name)}</strong>
                      <small>{active ? sensorStatus : 'Chọn để xem'}</small>
                    </span>
                  </button>
                );
              })}
            </nav>

            <section className={styles.environmentSection} aria-label="Môi trường trong phòng">
              <div className={styles.environmentGrid}>
                <MetricCard
                  title="Nhiệt độ"
                  metric="temperature"
                  value={environment.temperature}
                  history={this.state.sensorHistory.temperature}
                />
                <MetricCard
                  title="Độ ẩm"
                  metric="humidity"
                  value={environment.humidity}
                  history={this.state.sensorHistory.humidity}
                />
                <article className={styles.sensorCard}>
                  <div className={styles.sensorCardHeading}>
                    <span className={`${styles.metricIcon} ${styles.sensorIcon}`}><Icon name="sensor" size={20} /></span>
                    <h3>Cảm biến phòng</h3>
                  </div>
                  <dl className={styles.sensorDetails}>
                    <div><dt>Kiểu thiết bị</dt><dd>{environment.sensor ? 'DHT22' : '—'}</dd></div>
                    <div><dt>Kết nối</dt><dd>{environment.sensor ? 'GPIO 4' : 'Chưa gán'}</dd></div>
                    <div><dt>Trạng thái</dt><dd className={hasReading ? styles.sensorOnline : styles.sensorWaiting}>{environment.sensor ? (hasReading ? 'Đang nhận dữ liệu' : 'Đang chờ') : 'Không khả dụng'}</dd></div>
                    <div><dt>Số đo gần nhất</dt><dd>{hasReading && this.state.lastReadingAt ? new Date(this.state.lastReadingAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : 'Chưa có dữ liệu'}</dd></div>
                  </dl>
                </article>
              </div>
            </section>

            <section id="room-equipment" className={styles.equipmentSection} aria-labelledby="equipment-title">
              <div className={styles.sectionHeading}>
                <div>
                  <h2 id="equipment-title">Thiết bị trong phòng</h2>
                  <p>Điều khiển thiết bị tại {displayRoomName(selectedRoom?.name)}. Thay đổi có hiệu lực ngay.</p>
                </div>
                <span className={styles.sectionCount}>{controlSections.length} nhóm</span>
              </div>

              {controlSections.length ? (
                <div className={styles.controlGrid}>
                  {controlSections.map((section, index) => (
                    <article className={styles.controlPanel} key={section.id}>
                      <Accordion title={section.title} isOpen={index === 0}>
                        {section.content}
                      </Accordion>
                    </article>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <span className={styles.emptyIcon}><Icon name="bulb" size={20} /></span>
                  <div>
                    <strong>Phòng này chưa có thiết bị điều khiển</strong>
                    <p>Số đo môi trường sẽ hiển thị phía trên khi cảm biến gửi dữ liệu.</p>
                  </div>
                </div>
              )}
            </section>
            </>}
          </main>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state: any) {
  return {
    devices: state.deviceReducer.devices ?? [],
    rooms: state.roomReducer.rooms ?? [],
    loading: state.pageReducer.loading,
  };
}

const mapDispatchToProps = (dispatch: any) => ({
  fetchRooms: () => dispatch({ type: FETCH_ROOMS }),
  fetchDevices: (roomId: string) => dispatch({ type: FETCH_DEVICES, payload: roomId }),
});

export default connect(mapStateToProps, mapDispatchToProps)(RealRoom);

function getLightsLayout(device: IDevice) {
  if (device.type === constants.LIGHT) {
    return <OnOffLight key={device.id} device={device} />;
  }
  if (device.type === constants.BRIGHT_LIGHT) {
    return <BrightLight key={device.id} device={device} />;
  }
  if (device.type === constants.RGB_LIGHT) {
    return <RgbLight key={device.id} device={device} />;
  }
  return null;
}

function getScenarioLayout(device: IDevice) {
  return <Scenario device={device} key={device.id} />;
}

function getServiceLayout(device: IDevice) {
  return <Service device={device} key={device.id} />;
}

function getDeviceMedia(device: IDevice) {
  return (
    <MediaProvider key={device.id}>
      <Media device={device} />
    </MediaProvider>
  );
}

function getDeviceAirCondition(device: IDevice) {
  return <AirCondition key={device.id} device={device} />;
}

function getCurtainLayout(device: IDevice) {
  return <Curtain key={device.id} device={device} />;
}
