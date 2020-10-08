import React, { Component } from 'react'
import { connect } from 'react-redux'
import { FETCH_DEVICES } from '../../actionTypes'

import FormBright from '../../components/FormBright'
import FormRgb from '../../components/FormRgb'
import ToggleButton from '../../components/ToggleButton'
import { EQUIPMENT_INFO_ID } from '../../constants'

const LIGHT = 'light'
const BRIGHT_LIGHT = 'bright_light'
const RGB_LIGHT = 'rgb_light'
const INTEGER_100 = 'integer_100'
const INTEGER_RED = 'integer_red'
const INTEGER_GREEN = 'integer_green'
const INTEGER_BLUE = 'integer_blue'

interface IHomeProps {
    devices?: Array<IDevice>;
    fetchDevices?: Function
}

interface IHomeState{
    room_id: string | null;
}
class Home extends Component<IHomeProps, IHomeState>{
    state: IHomeState = {
        room_id: localStorage.getItem(EQUIPMENT_INFO_ID)
    }

    onSelectRoomChanged = (e: React.FormEvent<HTMLSelectElement>) => {
        let new_room_id = e.currentTarget.value
        localStorage.setItem(EQUIPMENT_INFO_ID, new_room_id)
        this.setState({
            room_id: new_room_id
        })
        if(this.props.fetchDevices) this.props.fetchDevices();
    }
    render(){
        const devices: Array<IDevice> | undefined = this.props.devices;
        let listDeviceRendered;

        if(devices !== undefined){
            listDeviceRendered = devices.map((device: IDevice) => {
                let { device_status, cmd_topic_onoff } = getStatusAndCmdTopic(device)
                let actions = getActions(device, {status: device_status, cmd_topic: cmd_topic_onoff})
                return (
                    <tr key={device.id} role="row">
                    <td data-label="ID" role="cell" className="px-4 py-2">{device.id}</td>
                    <td data-label="Device" role="cell" className="px-4 py-2">{device.name}</td>
                    <td data-label="Type" role="cell" className="px-4 py-2">{device.type}</td>
                    <td data-label="Status" role="cell" className="px-4 py-2">{device_status ? 1 : 0}</td>
                    <td data-label="Action" role="cell" className="px-4 py-2 flex action-buttons">
                        <div className="action-container">{actions}</div>
                    </td>
                </tr>
                )
            });
        }else{
            listDeviceRendered = (
                <tr>
                    Not found
                </tr>
            )
        }
        return(
            <div className="container mx-auto">
                <div className="flex border-gray-400 pb-2 mt-2 flex-col">
                    <label className="font-bold">Select Room</label>
                    <select
                        className="bg-white border-gray-500 border-2  px-4 py-2 rounded-md max-w-xs"
                        value={this.state.room_id ? this.state.room_id : "1"}
                        onChange={(e) => this.onSelectRoomChanged(e)}>
                        <option value="1">Room 1</option>
                        <option value="2">Room 2</option>
                        <option value="3">Room 3</option>
                    </select>
                </div>
                <h1 className="my-2 font-bold text-xl">Devices</h1>
                <table className="w-full" role="table">
                    <thead role="rowgroup">
                        <tr role="row">
                            <th scope="col" role="columnheader" className="text-left px-4 py-2">Id</th>
                            <th scope="col" role="columnheader" className="text-left px-4 py-2">Device name</th>
                            <th scope="col" role="columnheader" className="text-left px-4 py-2">Device type</th>
                            <th scope="col" role="columnheader" className="text-left px-4 py-2">Status</th>
                            <th scope="col" role="columnheader" className="text-left px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody role="rowgroup">
                        {listDeviceRendered}
                    </tbody>
                </table>
            </div>
        );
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

export default connect(mapStateToProps, mapDispatchToProps)(Home);

function getStatusAndCmdTopic(device: IDevice){
    let device_topic_onoffs: Array<IDeviceTopic> | undefined;
    device_topic_onoffs = device.topics.filter(dt => dt.type === 'boolean')
    let cmd_topic_onoff = device_topic_onoffs.reduce((cmd_topic_toggle, dt_onoff): string => {
        if(cmd_topic_toggle === ""){
            return cmd_topic_toggle + dt_onoff.cmd_topic
        }
        return cmd_topic_toggle + "," +dt_onoff.cmd_topic
    }, "")
    return {
        device_status: device_topic_onoffs.every(dt_onoff => dt_onoff.status === '0') ? false : true,
        cmd_topic_onoff
    }
}

function getActions(device: IDevice, device_topic_onoff: IDeviceTopicOnOff){
    if(device.type === LIGHT){
        return <ToggleButton status={device_topic_onoff.status} cmd_topic={device_topic_onoff.cmd_topic} />;
    }else if(device.type ===  BRIGHT_LIGHT){
        let device_topic_bright: IDeviceTopic | undefined;
        device_topic_bright = device.topics.find(dt => dt.type === INTEGER_100)

        if(!device_topic_bright){
            return (
                <React.Fragment>
                    <ToggleButton status={device_topic_onoff.status} cmd_topic={device_topic_onoff.cmd_topic} />
                </React.Fragment>
            )
        }
        return (
            <React.Fragment>
                <ToggleButton status={device_topic_onoff.status} cmd_topic={device_topic_onoff.cmd_topic} />
                <FormBright
                    bright={device_topic_bright.status}
                    cmd_topic={device_topic_bright.cmd_topic}
                    status={device_topic_onoff.status}
                />
            </React.Fragment>
        )
    }else if(device.type === RGB_LIGHT){
        let device_topic_red = device.topics.find(dt => dt.type === INTEGER_RED);
        let device_topic_green = device.topics.find(dt => dt.type === INTEGER_GREEN);
        let device_topic_blue = device.topics.find(dt => dt.type === INTEGER_BLUE);

        return (
            <React.Fragment>
                <ToggleButton status={device_topic_onoff.status} cmd_topic="" cmd_topics={device_topic_onoff.cmd_topic}  toggle_rgb={true} />
                <FormRgb
                    red_status={device_topic_red?.status}
                    red_cmd_topic={device_topic_red?.cmd_topic}
                    green_status={device_topic_green?.status}
                    green_cmd_topic={device_topic_green?.cmd_topic}
                    blue_status={device_topic_blue?.status}
                    blue_cmd_topic={device_topic_blue?.cmd_topic}
                    status={device_topic_onoff.status}
                />
            </React.Fragment>
        )
    }
}
