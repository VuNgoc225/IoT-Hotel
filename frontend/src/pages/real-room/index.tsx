import React from 'react'
import { Accordion } from '../../components/shared/accordion'
import OnOffLight from './light-on-off'
import BrightLight from './bright-light'
import { FETCH_DEVICES } from '../../actionTypes'
import { connect } from 'react-redux'
import * as constants from '../../constants'
import RgbLight from './rgb-light'
import styles from './index.module.scss'
import { Scenario } from '../room/scenario'
import { Door } from '../room/door'
import { AirCondition } from '../room/air-condition'
import { Curtain } from '../room/curtain'
import { Heatpump } from '../room/heatpump'
import { Media } from '../room/media'
import { MediaProvider } from '../../context/media-context'

interface IRealRoom{
    devices?: Array<IDevice>;
    fetchDevices?: Function
}
interface IRealRoomState{
    room_id: string | null;
}
class RealRoom extends React.Component<IRealRoom>{
    state: IRealRoomState = {
        room_id: localStorage.getItem(constants.EQUIPMENT_INFO_ID)
    }
    onSelectRoomChanged = (e: React.FormEvent<HTMLSelectElement>) => {
        let new_room_id = e.currentTarget.value
        localStorage.setItem(constants.EQUIPMENT_INFO_ID, new_room_id)
        this.setState({
            room_id: new_room_id
        })
        if(this.props.fetchDevices) this.props.fetchDevices();
    }
    render(){
        const devices: Array<IDevice> | undefined = this.props.devices;
        let content = (
            <div>
            </div>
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

        if(devices !== undefined){
            let devicesLayouts = devices.map(device =>
                getDeviceLayout(device)
            )
            let deviceMedia = devices.map(device => 
                getDeviceMedia(device)
            )
            let deviceAirCondition = devices.map(device => 
                getDeviceAirCondition(device)
            )
            let deviceCurtain = devices.map(device => 
                getCurtainn(device)
            )
            
            content = (
                <div>
                    {devicesLayouts}
                </div>
            )

            contentMedia = (
                <div>
                    {deviceMedia}
                </div>
            )

            contentAirCondition = (
                <div>
                    {deviceAirCondition}
                </div>
            )

            contentCurtain = (
                <div>
                    {deviceCurtain}
                </div>
            )
        }else{
            content = (
                <div>Devices not found!</div>
            )
        }

        return(
            <div>
                <div className={styles.coverContainer}>
                    <img src={process.env.PUBLIC_URL + "/cover3x.png"} alt=""/>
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
                <div className="block relative">
                    <select
                        className={`${styles.selectRoom} + block appearance-none w-full bg-white border `}
                        value={this.state.room_id ? this.state.room_id : "3"}
                        onChange={(e) => this.onSelectRoomChanged(e)}
                    >
                        <option value="1">Room 1</option>
                        <option value="2">Room 2</option>
                        <option value="3">Room 3</option>
                    </select>
                    <div className={styles.scaret}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd" d="M2.30565 0C1.01691 0 0.328148 1.51788 1.17679 2.48776L4.87114 6.70987C5.46875 7.39286 6.53125 7.39286 7.12887 6.70987L10.8232 2.48776C11.6719 1.51788 10.9831 0 9.69435 0H2.30565Z" fill="#929292"/>
                        </svg>
                    </div>
                </div>

                <Accordion
                    title={`Scenario`}
                    isOpen={true}
                    onChange={() => {}}
                >
                    <Scenario/>
                </Accordion>

                <Accordion
                    title={`Door`}
                    isOpen={false}
                    onChange={() => {}}
                >
                    <Door/>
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
                    onChange={() => {}}
                >
                    {contentAirCondition}
                </Accordion>

                <Accordion
                    title={`Curtain`}
                    isOpen={false}
                    onChange={() => {}}
                >
                    {contentCurtain}
                </Accordion>

                <Accordion
                    title={`Heatpump`}
                    isOpen={false}
                    onChange={() => {}}
                >
                    <Heatpump/>
                </Accordion>

                <Accordion
                    title={`Sound And Music`}
                    isOpen={true}
                    onChange={() => {}}
                >
                    {contentMedia}
                </Accordion>
            </div>
        )
    }
}

function mapStateToProps(state: any){
    const { devices } = state.deviceReducer;
    return {
      devices: devices ? devices : []
    }
}

const mapDispatchToProps = (dispatch: any) => {
    return {
      fetchDevices: () => dispatch({ type: FETCH_DEVICES})
    }
  }

export default connect(mapStateToProps, mapDispatchToProps)(RealRoom);

function getDeviceLayout(device: IDevice){
    if(device.type === constants.LIGHT){
        return (<OnOffLight key={device.id} device={device} ></OnOffLight>)
    }
    if(device.type === constants.BRIGHT_LIGHT){
        return (<BrightLight key={device.id} device={device}></BrightLight>)
    }
    if(device.type === constants.RGB_LIGHT){
        return (<RgbLight key={device.id} device={device}></RgbLight>)
    }
}
function getDeviceMedia(device: IDevice){
    if(device.type === constants.MEDIA_PLAYER){
        return (
            <MediaProvider>
                <Media key={device.id} device={device}/>
            </MediaProvider>
        )
    }
}
function getDeviceAirCondition(device: IDevice){
    if(device.type === constants.AIR_CONDITION){
        return (
            <AirCondition key={device.id} device={device}/>
        )
    }
}
function getCurtainn(device: IDevice){
    if(device.type === constants.CURTAIN){
        return (
            <Curtain key={device.id} device={device}/>
        )
    }
}