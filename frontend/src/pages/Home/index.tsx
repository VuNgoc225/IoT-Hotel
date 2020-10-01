import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectDevices, fetchDevices, Device, DeviceTopic, EQUIPMENT_INFO_ID } from './homeSlice'
import { FormBright } from '../../components/FormBright'
import { FormRgb } from '../../components/FormRgb'
import { ToggleButton } from '../../components/ToggleButton'

const LIGHT = 'light'
const BRIGHT_LIGHT = 'bright_light'
const RGB_LIGHT = 'rgb_light'
const INTEGER_100 = 'integer_100'
const INTEGER_RED = 'integer_red'
const INTEGER_GREEN = 'integer_green'
const INTEGER_BLUE = 'integer_blue'

interface DeviceTopicOnOff{
    status: boolean,
    cmd_topic: string,
}

export function Home(){
    const devices = useSelector(selectDevices)
    const [room_id, setRoomId] = useState(localStorage.getItem(EQUIPMENT_INFO_ID) || "1");
    const dispatch = useDispatch()
    
    const listDeviceRendered = devices.map((device: Device) => {
        let { device_status, cmd_topic_onoff } = getStatusAndCmdTopic(device)
        let actions = getActions(device, {status: device_status, cmd_topic: cmd_topic_onoff})
        return (
            <tr key={device.id}>
            <td className="border-b-2 px-4 py-2">{device.id}</td>
            <td className="border-b-2 px-4 py-2">{device.name}</td>
            <td className="border-b-2 px-4 py-2">{device.type}</td>
            <td className="border-b-2 px-4 py-2">{device_status ? 1 : 0}</td>
            <td className="border-b-2 px-4 py-2 flex">
                {actions}
            </td>
        </tr>
        )
    });

    // componentDidMount
    useEffect(() => {
        dispatch(fetchDevices())
        // dispatch(fetchDevices())
        // setInterval(() => {
        //     dispatch(fetchDevices())
        // }, 300)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onSelectRoomChanged = (e: React.FormEvent<HTMLSelectElement>) => {       
        let new_room_id = e.currentTarget.value 
        setRoomId(new_room_id)
        localStorage.setItem(EQUIPMENT_INFO_ID, new_room_id)
        dispatch(fetchDevices())
    }
    
    return(
        <div className="container mx-auto">
            <div className="flex border-b-2 border-gray-400 pb-2 mt-2 flex-col">
                <label className="font-bold">Select Room</label>
                <select 
                    className="bg-white border-gray-500 border-2  px-4 py-2 rounded-md max-w-xs"
                    value={room_id}
                    onChange={(e) => onSelectRoomChanged(e)}>
                    <option value="1">Room 1</option>
                    <option value="2">Room 2</option>
                    <option value="3">Room 3</option>
                </select>
            </div>
            <h1 className="my-2 font-bold text-xl">Devices</h1>
            <table className="table-auto w-full">
                <thead>
                    <tr>
                        <th className="text-left border-b-2 px-4 py-2">Id</th>
                        <th className="text-left border-b-2 px-4 py-2">Device name</th>
                        <th className="text-left border-b-2 px-4 py-2">Device type</th>
                        <th className="text-left border-b-2 px-4 py-2">Status</th>
                        <th className="text-left border-b-2 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {listDeviceRendered}
                </tbody>
            </table>
        </div>
    );
}

function getStatusAndCmdTopic(device: Device){
    let device_topic_onoffs: Array<DeviceTopic> | undefined;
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

function getActions(device: Device, device_topic_onoff: DeviceTopicOnOff){
    if(device.type === LIGHT){
        return <ToggleButton status={device_topic_onoff.status} cmd_topic={device_topic_onoff.cmd_topic} />;
    }else if(device.type ===  BRIGHT_LIGHT){
        let device_topic_bright: DeviceTopic | undefined;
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
        
        if(device.type === RGB_LIGHT){
            console.log("device.topics", device_topic_onoff.cmd_topic)
        }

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