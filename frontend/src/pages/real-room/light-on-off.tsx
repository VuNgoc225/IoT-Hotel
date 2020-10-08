import React from 'react'
import { Toggle } from '../../components/shared/toggle'
import styles from './lightonoff.module.scss'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../../actionTypes'
import { RGB_LIGHT } from '../../constants'


type LightOnOffProps = {
    device: IDevice
}

function LightOnOff(props: LightOnOffProps){
    let dispatch = useDispatch()
    let device_topic_onoffs = props.device.topics.filter(dt => dt.type === 'boolean');
    let cmd_topics_onoff = device_topic_onoffs.reduce((cmd_toggle, topic) =>{
        if(cmd_toggle === ''){
            return cmd_toggle + topic.cmd_topic;
        }
        return cmd_toggle + ',' + topic.cmd_topic;
    }, '')
    let status = device_topic_onoffs.every(dt_onoff => dt_onoff.status === '0') ? false : true;
    
    
    const onToggleClicked = (idx, data) => {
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

    return(
        <div className={styles.deviceContainer}>
            <div className={styles.deviceName}>{props.device.name}</div>
            <Toggle 
                checked={status}
                onChange={(data) => onToggleClicked(1, data) }></Toggle>
        </div>
    )
}

export default LightOnOff;