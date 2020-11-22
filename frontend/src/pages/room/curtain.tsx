import React from 'react';
import { useDispatch } from 'react-redux';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import styles from './curtain.module.scss';
import * as actionTypes from '../../actionTypes'

export function Curtain(props): JSX.Element {
  let dispatch = useDispatch()

  // Curtain close
  let device_topic_close = props.device.topics.filter(dt => dt.type === 'curtain_close');
  let cmd_topics_close = device_topic_close.reduce((cmd_toggle, topic) =>{
      if(cmd_toggle === ''){
          return cmd_toggle + topic.cmd_topic;
      }
      return cmd_toggle + ',' + topic.cmd_topic;
  }, '')
  let statusClose = device_topic_close.every(dt_close => dt_close.status === '0') ? false : true;

  // Curtain open
  let device_topic_open = props.device.topics.filter(dt => dt.type === 'curtain_open');
  let cmd_topics_open = device_topic_open.reduce((cmd_toggle, topic) =>{
      if(cmd_toggle === ''){
          return cmd_toggle + topic.cmd_topic;
      }
      return cmd_toggle + ',' + topic.cmd_topic;
  }, '')
  let statusOpen = device_topic_open.every(dt_open => dt_open.status === '0') ? false : true;

  const buttonCircles: ButtonCircleData[] = [
    {
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/open.svg',
      color: '#CFA3FF',
      isActive: false,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
      isFlash: true
    },
    {
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/close.svg',
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      isFlash: true
    },
    {
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Stop',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/stop.svg',
      isFlash: true
    },
  ];

  function handleChangeOpen(data): void {
    // TODO:
    switch (data.text) {
      case "Open":
        dispatch({
          type: actionTypes.EXECUTE,
          payload: {
              topic: cmd_topics_open,
              status: statusOpen,
              topics: cmd_topics_open
          }
        })
        break;
      case "Close":
        dispatch({
          type: actionTypes.EXECUTE,
          payload: {
              topic: cmd_topics_close,
              status: statusClose,
              topics: cmd_topics_close
          }
        })
        break;
      default:
        break;
    }
  }

  return (
    <div className={styles.curtain}>
      {buttonCircles.map(
        (
          { icon, isActive, text, borderColor, color, activeColor, alt, isFlash },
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
                onChange={handleChangeOpen}
              />
            </div>
          );
        }
      )}
    </div>
  );
}
