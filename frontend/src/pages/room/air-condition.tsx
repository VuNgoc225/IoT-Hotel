import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionData } from '../../components/shared/accordion';
import * as actionTypes from '../../actionTypes'
import TemperaturePicker from '../../components/shared/air-condition-temperature-picker';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import {
  ButtonRadius,
  ButtonRadiusData
} from '../../components/shared/button-radius';

import styles from './air-condition.module.scss';

type AirConditionProps = {
  device: IDevice
}

export function AirCondition(props:AirConditionProps): JSX.Element {
  let dispatch = useDispatch()

  // Air Condition on/off
  let device_topic_onoffs = props.device.topics.filter(dt => dt.type === 'boolean');
  let cmd_topics_onoff = device_topic_onoffs.reduce((cmd_toggle, topic) =>{
      if(cmd_toggle === ''){
          return cmd_toggle + topic.cmd_topic;
      }
      return cmd_toggle + ',' + topic.cmd_topic;
  }, '')
  let status = device_topic_onoffs.every(dt_onoff => dt_onoff.status === '0') ? false : true;
  const buttonCircles: ButtonCircleData[] = [
    {
      text: 'Off',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/off.svg',
      alt: 'Off',
      color: '#48d3fa'
    },
    {
      text: 'Normal',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/normal.svg',
      alt: 'Normal'
    },
    {
      text: 'Day',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/day.svg',
      alt: 'Day'
    },
    {
      text: 'Night',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/night.svg',
      alt: 'Night'
    }
  ];
  const buttonMode: ButtonCircleData[] = [
    {
      text: 'Cool',
      icon: '/icons/cool.svg',
      alt: 'Cool',
      color: '#48d3fa'
    },
    {
      text: 'Dry',
      icon: '/icons/dry.svg',
      alt: 'Dry'
    },
    {
      text: 'Fan',
      icon: '/icons/fan.svg',
      alt: 'Fan'
    }
  ];
  const buttonFan: ButtonRadiusData[] = [
    {
      text: 'LOW',
    },
    {
      text: 'MED',
    },
    {
      text: 'HIGH',
    }
  ];

  const [color, setColor] = useState({
    hue: 240,
    saturation: 100,
    luminosity: 50,
    alpha: 1,
  });

  const onInput = (hue, rgb) => {
    // console.log('[rgb]', rgb);
    setColor((prev) => {
      return {
        ...prev,
        hue,
      };
    });
  };


  function handleChangeOpen(data): void {
    // TODO:
    switch (data.text) {
      case "Off":
        dispatch({
          type: actionTypes.EXECUTE,
          payload: {
              topic: cmd_topics_onoff,
              status: status,
              topics: cmd_topics_onoff
          }
        })
        break;
      case "Normal":
        console.log("Normal")
        break;
      case "Day":
        console.log("Day")
        break;
      case "Night":
        console.log("Night")
        break;
      default:
        break;
    }
  }

  return (
    <div className={styles.aircondition}>
      <div className={styles.picker}>
        <div className={styles.name}></div>
        <div className={styles.temperatureCircle}>
          <TemperaturePicker device={props.device} {...color} onInput={onInput} />
        </div>
      </div>
      <div className={styles.actions}>
        {buttonCircles.map(
          (
            { icon, isActive, text, borderColor, color, activeColor, alt },
            idx
          ) => {
            return (
              <div className={styles.item} key={idx}>
                <ButtonCircle
                  icon={icon}
                  isActive={isActive}
                  text={text}
                  color={color}
                  activeColor={activeColor}
                  borderColor={borderColor}
                  alt={alt}
                  onChange={handleChangeOpen}
                />
              </div>
            );
          }
        )}
      </div>
      <div className={styles.box}>
          <h5 className={styles.heading}>MODE</h5>
          <div className={styles.action}>
            {buttonMode.map(
            (
              { icon, isActive, text, borderColor, color, activeColor, alt },
              idx
            ) => {
              return (
                <div className={styles.item} key={idx}>
                  <ButtonCircle
                    icon={icon}
                    isActive={isActive}
                    text={text}
                    color={color}
                    activeColor={activeColor}
                    borderColor={borderColor}
                    alt={alt}
                    onChange={handleChangeOpen}
                  />
                </div>
              );
            }
          )}
          </div>
      </div>
      <div className={styles.box}>
          <h5 className={styles.heading}>FAN SPEED</h5>
          <div className={styles.fanSpeed}>
            {buttonMode.map(
              (
                { isActive, text },
                idx
              ) => {
                return (
                  <div className={styles.item} key={idx}>
                    <ButtonRadius
                      text={text}
                    >
                    </ButtonRadius>
                  </div>
                );
              }
            )}
          </div>
      </div>
    </div>
  );
}
