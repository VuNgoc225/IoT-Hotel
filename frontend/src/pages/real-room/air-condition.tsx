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
  let device_topic_onoff = props.device.topics.find(dt => dt.type === 'boolean');

  let status = device_topic_onoff?.status == "0" ? "1":"0";
  status = "0";

  const onChangeOff = (data) => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_onoff.cmd_topic,
          status: status
      }
    })
  }

  const buttonCircles: ButtonCircleData[] = [
    {
      onChange: onChangeOff,
      text: status == "0" ? "Tắt": "Bật",
      isActive: status !== "0",
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/off.svg',
      alt: status == "0" ? "Tắt": "Bật",
      color: "#71E0FF",
      borderColor: "#71E0FF",
    },
    {
      text: 'Bình thường',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/normal.svg',
      alt: 'Bình thường'
    },
    {
      text: 'Ban ngày',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/day.svg',
      alt: 'Ban ngày'
    },
    {
      text: 'Ban đêm',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/night.svg',
      alt: 'Ban đêm'
    }
  ];

  const buttonMode: ButtonCircleData[] = [
    {
      text: 'Làm mát',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/cool.svg',
      alt: 'Làm mát',
      color: '#48d3fa'
    },
    {
      text: 'Hút ẩm',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/dry.svg',
      alt: 'Hút ẩm'
    },
    {
      text: 'Quạt',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/fan.svg',
      alt: 'Quạt'
    }
  ];
  const buttonFan: ButtonRadiusData[] = [
    {
      text: 'Thấp',
    },
    {
      text: 'Trung bình',
    },
    {
      text: 'Cao',
    }
  ];


  const [color, setColor] = useState({
    hue: 240,
    saturation: 100,
    luminosity: 50,
    alpha: 1,
  });

  const onInput = (hue, rgb) => {
    setColor((prev) => {
      return {
        ...prev,
        hue,
      };
    });
  };

  return (
    <div className={styles.aircondition}>
      <div className={styles.picker}>
        <div className={styles.name}></div>
        <div className={styles.temperatureCircle}>
          <TemperaturePicker device={props.device} {...color} onInput={onInput} />
        </div>
      </div>
      <div className={styles.action}>
        {buttonCircles.map(
          (
            { icon, isActive, text, borderColor, color, activeColor, alt, onChange },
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
                  onChange={onChange}
                />
              </div>
            );
          }
        )}
      </div>
      <div className={styles.box}>
          <h5 className={styles.heading}>CHẾ ĐỘ</h5>
          <div className={styles.action}>
            {buttonMode.map(
            (
              { icon, isActive, text, borderColor, color, activeColor, alt, onChange },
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
                    onChange={onChange}
                  />
                </div>
              );
            }
          )}
          </div>
      </div>
      <div className={styles.box}>
          <h5 className={styles.heading}>TỐC ĐỘ QUẠT</h5>
          <div className={styles.fanSpeed}>
            {buttonFan.map(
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
