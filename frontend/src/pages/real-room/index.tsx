import React from 'react'
import { Accordion } from '../../components/shared/accordion'
import OnOffLight from './light-on-off'
import BrightLight from './bright-light'
import { FETCH_DEVICES } from '../../actionTypes'
import { connect } from 'react-redux'
import * as constants from '../../constants'
import RgbLight from './light-rgb'
import styles from './index.module.scss'
import { Scenario } from '../room/scenario'
import { Door } from '../room/door'
import { AirCondition } from '../room/air-condition'
import { Curtain } from '../room/curtain'
import { Heatpump } from '../room/heatpump'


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

        if(devices !== undefined){
            let devicesLayouts = devices.map(device => 
                getDeviceLayout(device)    
            )
            content = (
                <div>
                    {devicesLayouts}
                </div>
            )
        }else{
            content = (
                <div>Devices not found!</div>
            )
        }

        return(
            <div>
                <select
                    className={styles.selectRoom}
                    value={this.state.room_id ? this.state.room_id : "3"}
                    onChange={(e) => this.onSelectRoomChanged(e)}
                >
                    <option value="1">Room 1</option>
                    <option value="2">Room 2</option>
                    <option value="3">Room 3</option>
                </select>
                
                <div className={styles.coverContainer}>
                    <img src={process.env.PUBLIC_URL + "/cover3x.png"} alt=""/>
                    <span className={styles.overLay}></span>
                    <span className={styles.text}>Room control</span>
                </div>
                <Accordion
                    title={`Scenario`}
                    content={Scenario()}
                    isOpen={true}
                    onChange={() => {}}
                />
                <Accordion
                    title={`Door`}
                    content={Door()}
                    isOpen={false}
                    onChange={() => {}}
                />
                <Accordion 
                    title="Lights"
                    isOpen={true}
                    content={content}
                />
                <Accordion
                    title={`Air Condition`}
                    content={AirCondition()}
                    isOpen={false}
                    onChange={() => {}}
                />
                <Accordion
                    title={`Curtain`}
                    content={Curtain()}
                    isOpen={false}
                    onChange={() => {}}
                />
                <Accordion
                    title={`Heatpump`}
                    content={Heatpump()}
                    isOpen={false}
                    onChange={() => {}}
                />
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