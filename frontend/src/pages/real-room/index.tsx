import React from 'react';
import { connect } from 'react-redux';
import { Accordion } from '../../components/shared/accordion';
import WebSocket from '../../components/WebSocket/WebSocket';
import Temperature from '../../components/shared/temperature';
import {
  FETCH_DEVICES,
  FETCH_ROOMS,
} from '../../actionTypes';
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

interface IRealRoomProps {
  loading: boolean;
  rooms?: Array<IRoom>;
  devices?: Array<IDevice>;
  fetchDevices?: (roomId: string) => void;
  fetchRooms?: () => void;
}

interface IRealRoomState {
  room_id: string | null;
}

interface IControlSection {
  id: string;
  title: string;
  content: JSX.Element;
}

function LoadingIndicator(): JSX.Element {
  return (
    <main className={styles.loadingScreen} role="status" aria-live="polite">
      <span className={styles.loadingMark} aria-hidden="true" />
      <span>Loading room devices…</span>
    </main>
  );
}

class RealRoom extends React.Component<IRealRoomProps, IRealRoomState> {
  state: IRealRoomState = {
    room_id: localStorage.getItem(constants.EQUIPMENT_INFO_ID),
  };

  componentDidMount() {
    this.props.fetchRooms?.();
  }

  onSelectRoomChanged = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const roomId = event.currentTarget.value;
    localStorage.setItem(constants.EQUIPMENT_INFO_ID, roomId);
    this.setState({ room_id: roomId });
    this.props.fetchDevices?.(roomId);
  };

  render(): JSX.Element {
    const rooms = this.props.rooms ?? [];
    const devices = this.props.devices ?? [];
    const selectedRoom = rooms.find(room => String(room.id) === String(this.state.room_id)) ?? rooms[0];
    const selectedRoomId = selectedRoom ? String(selectedRoom.id) : '';

    if (this.props.loading) {
      return <LoadingIndicator />;
    }

    const roomTemperatures = devices
      .filter(device => device.type === constants.TEMPERATURE)
      .map(getDeviceTemperature);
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
        title: 'Scenarios and services',
        content: <div className={styles.deviceCollection}>{scenarios}{services}</div>,
      });
    }

    if (lights.length) {
      controlSections.push({
        id: 'lighting',
        title: 'Lighting',
        content: <div className={styles.deviceCollection}>{lights}</div>,
      });
    }

    if (airConditioners.length) {
      controlSections.push({
        id: 'climate',
        title: 'Air conditioning',
        content: <div className={styles.deviceCollection}>{airConditioners}</div>,
      });
    }

    if (curtains.length) {
      controlSections.push({
        id: 'curtains',
        title: 'Curtains',
        content: <div className={styles.deviceCollection}>{curtains}</div>,
      });
    }

    if (mediaPlayers.length) {
      controlSections.push({
        id: 'audio',
        title: 'Sound and music',
        content: <div className={styles.deviceCollection}>{mediaPlayers}</div>,
      });
    }

    return (
      <div className={styles.appShell}>
        <WebSocket deviceIds={devices.map(device => device.id)} />

        <header className={styles.topbar}>
          <div className={styles.brandLockup}>
            <span className={styles.brandMark} aria-hidden="true">M</span>
            <span className={styles.brandName}>The Mansions</span>
            <span className={styles.brandDivider} aria-hidden="true" />
            <span className={styles.brandArea}>Smart hotel</span>
          </div>
          <span className={styles.topbarContext}>Room operations</span>
        </header>

        <main className={styles.page}>
          <section className={styles.pageHeading} aria-labelledby="room-control-title">
            <div>
              <h1 id="room-control-title">Room control</h1>
              <p>Choose a room to view its environment and connected equipment.</p>
            </div>

            <form className={styles.roomForm} onSubmit={event => event.preventDefault()}>
              <label htmlFor="room-select">Room</label>
              <select
                id="room-select"
                name="room"
                value={selectedRoomId}
                onChange={this.onSelectRoomChanged}
                disabled={!rooms.length}
              >
                {rooms.length ? rooms.map(room => (
                  <option key={room.id} value={String(room.id)}>{room.name}</option>
                )) : <option value="">No rooms available</option>}
              </select>
              <span className={styles.formHint}>The equipment list updates when you change rooms.</span>
            </form>
          </section>

          <section className={styles.pageSection} aria-labelledby="environment-title">
            <div className={styles.sectionHeading}>
              <div>
                <h2 id="environment-title">Environmental readings</h2>
                <p>Measurements from the room sensor update automatically.</p>
              </div>
              {roomTemperatures.length > 0 && (
                <span className={styles.sensorSource}>
                  {selectedRoomId === '18' ? 'DHT22 · GPIO 4' : 'Connected sensor'}
                </span>
              )}
            </div>

            {roomTemperatures.length ? (
              <div className={styles.readingsList}>{roomTemperatures}</div>
            ) : (
              <div className={styles.emptyState}>
                No environmental sensor is assigned to this room.
              </div>
            )}
          </section>

          <section className={styles.pageSection} aria-labelledby="equipment-title">
            <div className={styles.sectionHeading}>
              <div>
                <h2 id="equipment-title">Room equipment</h2>
                <p>Open a section to manage equipment assigned to this room.</p>
              </div>
              <span className={styles.sectionCount}>
                {controlSections.length} {controlSections.length === 1 ? 'group' : 'groups'}
              </span>
            </div>

            {controlSections.length ? (
              <div className={styles.controlGrid}>
                {controlSections.map((section, index) => (
                  <div className={styles.controlPanel} key={section.id}>
                    <Accordion title={section.title} isOpen={index === 0}>
                      {section.content}
                    </Accordion>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                No additional controls are configured for {selectedRoom?.name ?? 'this room'}.
              </div>
            )}
          </section>
        </main>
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

function getDeviceTemperature(device: IDevice) {
  return <Temperature key={device.id} device={device} />;
}

function getCurtainLayout(device: IDevice) {
  return <Curtain key={device.id} device={device} />;
}
