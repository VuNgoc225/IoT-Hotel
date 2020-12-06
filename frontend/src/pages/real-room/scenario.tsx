import {ButtonCircle} from "../../components/shared/button-circle";
import React from "react";
import { useDispatch } from "react-redux";
import * as actionTypes from '../../actionTypes'
import * as constants from '../../constants'

export type ScenarioProps = {
  device: IDevice
}

export const Scenario = (
  props: ScenarioProps
) => {
  let dispatch = useDispatch()
  const onClick = () => {
    const device_topic_onoffs = props.device.topics.find(dt => dt.type === 'boolean');
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
        topic: device_topic_onoffs.cmd_topic,
        status: constants.SCENARIO_CMD_MESSAGE,
        topic_type: 'boolean'
      }
    })
  }
  return (
    <div className="col-4 d-flex justify-content-center">
      <ButtonCircle
        isActive={false}
        text={props.device.name}
        color={props.device.data.color}
        borderColor={props.device.data.color}
        icon={process.env.REACT_APP_PUBLIC_URL + '/' + props.device.data.icon}
        onChange={onClick}
      />
    </div>
  )
}
