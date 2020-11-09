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
    let device_topic_onoff = props.device.topics.find(dt => dt.type === 'boolean');

    let status = device_topic_onoff.status == "0" ? "1":"0";
    const checked = status == "0"

    let device_topic_bright: IDeviceTopic | undefined;
    device_topic_bright = props.device.topics.find(dt => dt.type === INTEGER_100)
    let bright = device_topic_bright?.status ? parseInt(device_topic_bright?.status) / 100 : 0;

    const onToggleClicked = (data) => {
        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topic: device_topic_onoff.cmd_topic,
                status: status,
                topic_type: 'boolean'
            }

        })
    }

    const onChangeDragBar = (data) => {
        let new_bright = parseInt(data.ratio.substring(0,2)) | 0;

        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topic: device_topic_bright?.cmd_topic,
                status: new_bright,
                topic_type: 'integer_100',
            }
        })
    }

    return(
        <div className={styles.lighting}>
            <div className={styles.item}>
                <div className={styles.name}>{props.device.name}</div>
                <div className={styles.drag}>
                    <DragBar
                    ratio={bright}
                    color={'linear-gradient(106.72deg, #71e0ff 9.63%, #00bff5 105.41%)'}
                    onChange={(data) => onChangeDragBar(data)}
                    />
                </div>
                <div className={styles.toggle}>
                    <Toggle
                    checked={checked}
                    onChange={(data) => onToggleClicked(data)}
                    />
                </div>
            </div>
        </div>
    )
}

export default BrightLight;