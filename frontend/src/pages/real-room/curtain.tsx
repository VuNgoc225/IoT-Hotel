import React from 'react';
import { useDispatch } from 'react-redux';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import styles from './curtain.module.scss';
import * as actionTypes from '../../actionTypes'
import * as constants from '../../constants'

export function Curtain(props): JSX.Element {
  let dispatch = useDispatch()

  // Curtain
  let device_topic_open = props.device.topics.find(dt => dt.type === 'curtain_open');
  let device_topic_close = props.device.topics.find(dt => dt.type === 'curtain_close');
  let device_topic_stop = props.device.topics.find(dt => dt.type === 'curtain_stop');

  const onChangeOpen = (data) => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_open.cmd_topic,
          status: constants.CURTAIN_CMD_MESSAGE
      }
    })
  }

  const onChangeClose = (data) => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_close.cmd_topic,
          status: constants.CURTAIN_CMD_MESSAGE
      }
    })
  }

  const onChangeStop = (data) => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_stop.cmd_topic,
          status: constants.CURTAIN_CMD_MESSAGE
      }
    })
  }

  const buttonCircles: ButtonCircleData[] = [
    {
      onChange: onChangeOpen,
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/open.svg',
      color: '#71E0FF',
      isActive: false,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
      isFlash: true
    },
    {
      onChange: onChangeClose,
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/close.svg',
      color: '#71E0FF',
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      isFlash: true
    },
    {
      onChange: onChangeStop,
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/stop.svg',
      color: '#71E0FF',
      isActive: false,
      text: 'Stop',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      isFlash: true
    },
  ];

  return (
    <div className={styles.curtain}>
      {buttonCircles.map(
        (
          { icon, isActive, text, borderColor, color, activeColor, alt, isFlash, onChange },
          idx
        ) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
                color={color}
                activeColor={activeColor}
                isActive={isActive}
                text={text}
                isFlash={isFlash}
                alt={alt}
                borderColor={borderColor}
                onChange={onChange}
              />
            </div>
          );
        }
      )}
    </div>
  );
}
