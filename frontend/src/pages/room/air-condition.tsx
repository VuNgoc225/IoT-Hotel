import React, { useState } from 'react';
import { AccordionData } from '../../components/shared/accordion';
import TemperaturePicker from '../../components/shared/air-condition-temperature-picker';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import styles from './air-condition.module.scss';

export function AirCondition(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      text: 'Off',
      url: '/icons/off.svg',
      alt: 'Off',
      color: '#48d3fa'
    },
    {
      text: 'Normal',
      url: '/icons/normal.svg',
      alt: 'Normal'
    },
    {
      text: 'Day',
      url: '/icons/day.svg',
      alt: 'Day'
    },
    {
      text: 'Night',
      url: '/icons/night.svg',
      alt: 'Night'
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


  function handleChangeOpen(data: AccordionData): void {
    // TODO:
    // console.log('clicked', data);
  }

  return (
    <div className={styles.aircondition}>
      <div className={styles.picker}>
        <div className={styles.name}></div>
        <div className={styles.temperatureCircle}>
          <TemperaturePicker {...color} onInput={onInput} />
        </div>
      </div>
      <div className={styles.actions}>
        {buttonCircles.map(
          (
            { url, isActive, text, borderColor, color, activeColor, alt },
            idx
          ) => {
            return (
              <div className={styles.item} key={idx}>
                <ButtonCircle
                  url={url}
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
  );
}
