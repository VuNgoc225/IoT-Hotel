import React from 'react'
import { Accordion } from '../../components/shared/accordion'
import OnOffLight from './light-on-off'
import BrightLight from './bright-light'
import {
    FETCH_ROOMS,
    FETCH_DEVICES
} from '../../actionTypes'
import { connect } from 'react-redux'
import * as constants from '../../constants'
import RgbLight from './rgb-light'
import WebSocket from '../../components/WebSocket/WebSocket'
import styles from './index.module.scss'
import { AirCondition } from './air-condition'
import { Curtain } from './curtain'
import { Door } from '../room/door'
import { Heatpump } from '../room/heatpump'
import { Scenario } from "./scenario";
import { Media } from './media'
import { MediaProvider } from '../../context/media-context'
import Service from './service'
import { Footer } from '../../components/shared/footer'
import Temperature from '../../components/shared/temperature';

import { usePromiseTracker } from "react-promise-tracker";
import Loader from 'react-loader-spinner';
interface IRealRoom {
    loading: boolean;
    rooms?: Array<IRoom>;
    devices?: Array<IDevice>;
    fetchDevices?: Function;
    fetchRooms?: Function;
}
interface IRealRoomState {
    room_id: string | null;
}

const LoadingIndicator = props => {
    const width = 100;
    const height = 100;
        return (
            <div
            style={{

                width: "100%",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
                <Loader type="ThreeDots" color="#2BAD60" height={height} width={width}/>
            </div>
        )
  };
class RealRoom extends React.Component<IRealRoom>{
    state: IRealRoomState = {
        room_id: localStorage.getItem(constants.EQUIPMENT_INFO_ID)
    }
    onSelectRoomChanged = (e: React.FormEvent<HTMLSelectElement>) => {
        let new_room_id = e.currentTarget.value
        this.setState({
            room_id: new_room_id
        })
        if (this.props.fetchDevices) this.props.fetchDevices(new_room_id);
    }
    componentDidMount(){
        if (this.props.fetchRooms) this.props.fetchRooms();
    }
    render() {
        const rooms: Array<IRoom> | undefined = this.props.rooms;
        const devices: Array<IDevice> | undefined = this.props.devices;
        const lights = devices?.filter(device => constants.LIGHTS.includes(device.type));
        let scenarios = devices?.filter(device => constants.SCENARIOS.includes(device.type));

        // scenarios = scenarios?.sort((a, b) => {
        //         if (a.data.priority !== null && b.data.priority !== null) {
        //             return a.data.priority - b.data.priority
        //         } else {
        //             return 0
        //         }
        //     })

        let services = devices?.filter(device => constants.SERVICES.includes(device.type));

        // services = services?.sort((a, b) => {
        //         if (a.data.priority !== null && b.data.priority !== null) {
        //             return a.data.priority - b.data.priority
        //         } else {
        //             return 0
        //         }
        //     })

        let curtains = devices?.filter(device => constants.CURTAINS.includes(device.type));

            let contentScenario = (
            <div>Scenarios not found</div>
        )
        if (scenarios !== undefined) {
            let contentScenarios = scenarios.map(scenario => getScenarioLayout(scenario))
            let contentServices = services?.map(service => getServiceLayut(service))

            contentScenario = (
                <React.Fragment>
                    <div className="row mt-2">
                        {contentScenarios}
                    </div>
                    <div className="row mt-2">
                        {contentServices}
                    </div>
                </React.Fragment>
            )
        }

        let content = (
            <div>Lights not found!</div>
        )

        if (lights !== undefined) {
            let lightsLayouts = lights.map(device =>
                getLightsLayout(device)
            )
            let contentMedia = (
                <div></div>
            )

            let contentAirCondition = (
                <div></div>
            )

            let contentCurtain = (
                <div></div>
            )

            if (devices !== undefined) {
                let devicesLayouts = devices.map(device =>
                    getLightsLayout(device)
                )
                let deviceMedia = devices.map(device =>
                    getDeviceMedia(device)
                )
                let deviceAirCondition = devices.map(device =>
                    getDeviceAirCondition(device)
                )
                let deviceTemperature = devices.map(device =>
                    getDeviceTemperature(device)
                )
                let deviceCurtain = devices.map(device =>
                    getCurtainn(device)
                )

                content = (
                    <div>
                        {lightsLayouts}
                    </div>
                )

                contentMedia = (
                    <div>
                        {deviceMedia}
                    </div>
                )

                contentAirCondition = (
                    <div>
                        {deviceTemperature}
                        {deviceAirCondition}
                    </div>
                )

                contentCurtain = (
                    <div>
                        {deviceCurtain}
                    </div>
                )
            } else {
                content = (
                    <div>Devices not found!</div>
                )
            }
            let curtainsLayout = (
                <div>Scenarios not found!</div>
            )
            if (curtains !== undefined) {
                curtainsLayout = (
                    <div className="row mt-2">
                        {curtains?.map(scenario => getScenarioLayout(scenario))}
                    </div>
                )
            }

            if(this.props.loading){
                return <LoadingIndicator loading={this.props.loading}/>
            }
            return (
                <div>
                   <WebSocket deviceIds={devices?.map(device => device.id)}/>

                    <div className={styles.coverContainer}>
                        <img src={process.env.REACT_APP_PUBLIC_URL + "/cover3x.png"} alt="" />
                        <span className={styles.overLay}></span>
                        <span className={styles.text}>Room control</span>
                    </div>
                    {/* <select
                    className={styles.selectRoom}
                    value={this.state.room_id ? this.state.room_id : "3"}
                    onChange={(e) => this.onSelectRoomChanged(e)}
                >
                    <option value="1">Room 1</option>
                    <option value="2">Room 2</option>
                    <option value="3">Room 3</option>
                </select> */}

                    <div className={styles.homeTitle}>Select room</div>
                    <div className={styles.blockElm}>
                        <select
                            className={`${styles.selectRoom} + block appearance-none w-full bg-white border `}
                            value={this.state.room_id ? this.state.room_id : "3"}
                            onChange={(e) => this.onSelectRoomChanged(e)}
                        >
                            {rooms?.map(room => {
                                return <option key={room.id} value={room.id}>{room.name}</option>
                            })}
                        </select>
                        <div className={styles.scaret}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" fill="none">
                                <path fillRule="evenodd" clipRule="evenodd" d="M2.30565 0C1.01691 0 0.328148 1.51788 1.17679 2.48776L4.87114 6.70987C5.46875 7.39286 6.53125 7.39286 7.12887 6.70987L10.8232 2.48776C11.6719 1.51788 10.9831 0 9.69435 0H2.30565Z" fill="#929292" />
                            </svg>
                        </div>
                    </div>

                    <Accordion
                        title={`Scenario`}
                        isOpen={true}
                        onChange={() => { }}
                    >
                        {contentScenario}
                    </Accordion>

                    <Accordion
                        title={`Door`}
                        isOpen={false}
                        onChange={() => { }}
                    >
                        <Door />
                    </Accordion>

                    <Accordion
                        title="Lights"
                        isOpen={true}
                    >
                        {content}
                    </Accordion>

                    <Accordion
                        title={`Air Condition`}
                        isOpen={true}
                        onChange={() => { }}
                    >
                        {contentAirCondition}
                    </Accordion>

                    <Accordion
                        title={`Curtain`}
                        isOpen={true}
                        onChange={() => { }}
                    >
                        {contentCurtain}
                    </Accordion>

                    <Accordion
                        title={`Heatpump`}
                        isOpen={false}
                        onChange={() => { }}
                    >
                        <Heatpump />
                    </Accordion>

                    <Accordion
                        title={`Sound And Music`}
                        isOpen={true}
                        onChange={() => { }}
                    >
                        {contentMedia}
                    </Accordion>
                    <Footer/>
                </div>
            )
        }
    }
}

function mapStateToProps(state: any) {
    const { loading } = state.pageReducer;
    const { rooms } = state.roomReducer;
    const { devices } = state.deviceReducer;
    return {
        devices: devices ? devices : [],
        rooms: rooms ? rooms : [],
        loading: loading,
    }
}

const mapDispatchToProps = (dispatch: any) => {
    return {
        fetchRooms: () => dispatch({ type: FETCH_ROOMS }),
        fetchDevices: (equipment_info_id) => dispatch({ type: FETCH_DEVICES, payload: equipment_info_id }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(RealRoom);

function getLightsLayout(device: IDevice) {
    if (device.type === constants.LIGHT) {
        return (<OnOffLight key={device.id} device={device} ></OnOffLight>)
    }
    if (device.type === constants.BRIGHT_LIGHT) {
        return (<BrightLight key={device.id} device={device}></BrightLight>)
    }
    if (device.type === constants.RGB_LIGHT) {
        return (<RgbLight key={device.id} device={device}></RgbLight>)
    }
}

function getScenarioLayout(scenario: IDevice) {
    return (
        <Scenario device={scenario} key={scenario.id} />
    )
}
function getServiceLayut(service: IDevice) {
    return (
        <Service device={service} key={service.id} />
    )
}
function getDeviceMedia(device: IDevice) {
    if (device.type === constants.MEDIA_PLAYER) {
        return (
            <MediaProvider key={device.id}>
                <Media key={device.id} device={device} />
            </MediaProvider>
        )
    }
}
function getDeviceAirCondition(device: IDevice) {
    if (device.type === constants.AIR_CONDITION) {
        return (
            <AirCondition key={device.id} device={device} />
        )
    }
}
function getDeviceTemperature(device: IDevice) {
    if (device.type === constants.TEMPERATURE) {
        return (
            <Temperature key={device.id} device={device} />
        )
    }
}
function getCurtainn(device: IDevice) {
    if (device.type === constants.CURTAIN) {
        return (
            <Curtain key={device.id} device={device} />
        )
    }
}
