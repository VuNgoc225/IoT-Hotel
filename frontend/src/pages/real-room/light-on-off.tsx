import React from 'react'
import { Toggle } from '../../components/shared/toggle'
import styles from './lightonoff.module.scss'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../../actionTypes'

type LightOnOffProps = {
    device: IDevice
}

function LightOnOff(props: LightOnOffProps){
    let dispatch = useDispatch()
    let device_topic_onoff = props.device.topics.find(dt => dt.type === 'boolean' && dt.topic_kind === '2');

    let status = device_topic_onoff.status == "0" ? "1":"0";
    const checked = status == "0"

    const onToggleClicked = (idx, data) => {
        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topic: device_topic_onoff.cmd_topic,
                status: status,
                topic_type: 'boolean'
            }
        })
    }

    return(
        <div className={styles.deviceContainer}>
            <div className={styles.deviceName}>{props.device.name}</div>
            <Toggle
                checked={checked}
                onChange={(data) => onToggleClicked(1, data) }></Toggle>
        </div>
    )
}

export default LightOnOff;