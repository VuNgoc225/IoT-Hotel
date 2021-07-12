import React from 'react'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../../actionTypes'
import { ButtonCircle } from '../../components/shared/button-circle'


type ServiceProps = {
    device: IDevice
}

function Service(props: ServiceProps){
    let dispatch = useDispatch()
    let device_topic_onoff = props.device.topics.find(dt => dt.type === 'boolean');
    const status = device_topic_onoff.status == "0" ? "1":"0";
    const isActive = device_topic_onoff.status == "0";

    const onClick = () => {
        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topic: device_topic_onoff.cmd_topic,
                status: status,
                topic_type: 'boolean'
            }

        })
    }

    return (
        <div className="col-4 d-flex justify-content-center">
          <ButtonCircle
            isActive={isActive}
            text={props.device.name}
            color={props.device.data.color}
            borderColor={props.device.data.color}
            icon={process.env.REACT_APP_PUBLIC_URL + '/' + props.device.data.icon}
            onChange={onClick}
          />
        </div>
      )
}

export default Service;