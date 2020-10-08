import React from 'react'
import { useDispatch } from 'react-redux';
import { DragBar } from '../../components/shared/drag-bar';
import { Toggle } from '../../components/shared/toggle'
import * as actionTypes from '../../actionTypes'
import styles from './light-bright.module.scss'
import { INTEGER_100, RGB_LIGHT } from '../../constants'


type BrightLight = {
    device: IDevice
}

function BrightLight(props: BrightLight){
    let dispatch = useDispatch()
    let device_topic_onoffs = props.device.topics.filter(dt => dt.type === 'boolean');
    let cmd_topics_onoff = device_topic_onoffs.reduce((cmd_toggle, topic) =>{
        if(cmd_toggle === ''){
            return cmd_toggle + topic.cmd_topic;
        }
        return cmd_toggle + ',' + topic.cmd_topic;
    }, '')
    let status = device_topic_onoffs.every(dt_onoff => dt_onoff.status === '0') ? false : true;

    let device_topic_bright: IDeviceTopic | undefined;
    device_topic_bright = props.device.topics.find(dt => dt.type === INTEGER_100)
    let bright = device_topic_bright?.status ? parseInt(device_topic_bright?.status) / 100 : 0;
    console.log("bright", bright);
    
    const onToggleClicked = (data) => {
        dispatch({
            type: actionTypes.CONTROL_DEVICE,
            payload: {
                topic: cmd_topics_onoff,
                status: status,
                topics: cmd_topics_onoff,
                topic_type: props.device.type === RGB_LIGHT ? 'toggle_rgb': ''
            }
        
        })
    }

    const onChangeDragBar = (data) => {
        console.log("onToggleClicked", data.ratio);
        let new_bright = parseInt(data.ratio.substring(0,2)) | 0;
        
        dispatch({
            type: actionTypes.CONTROL_DEVICE,
            payload: {
                topic: device_topic_bright?.cmd_topic,
                status: new_bright,
                topic_type: 'integer_100',
            }
        })
    }
    // TODO: ratio 1-100 | user keo thi lay gia tri cuoi cung
    return(
        <div className={styles.lighting}>
            <div className={styles.item}>
                <div className={styles.name}>Light 02</div>
                <div className={styles.drag}>
                    <DragBar
                    ratio={bright}
                    color={'linear-gradient(106.72deg, #71e0ff 9.63%, #00bff5 105.41%)'}
                    onChange={(data) => onChangeDragBar(data)}
                    />
                </div>
                <div className={styles.toggle}>
                    <Toggle
                    checked={status}
                    onChange={(data) => onToggleClicked(data)}
                    />
                </div>
            </div>
        </div>
    )
}

export default BrightLight;