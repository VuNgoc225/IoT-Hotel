import React, { useState } from 'react';
import { DragBar } from '../../components/shared/drag-bar';
import RadialColorPicker from '../../components/shared/radial-color-picker';
import { Toggle } from '../../components/shared/toggle';
import { ToggleRadialColorPicker } from '../../components/shared/toggle-radial-color-picker';
import {DragBarHsl} from '../../components/shared/drag-bar-hsl'
import { HSL_S, HSL_L } from '../../constants'

import styles from './lighting.module.scss';

export interface LightingData {
  name: string;
  ratio: number;
  dragColor?: string;
  readonly: boolean;
}

export function Lighting(): JSX.Element {
  const data: LightingData[] = [
    {
      name: 'Light 01',
      ratio: 0.7,
      readonly: false,
    },
    {
      name: 'Light 02',
      ratio: 0.28,
      dragColor: 'linear-gradient(135deg, #D5D5D5 0%, #929292 100%)',
      readonly: true,
    },
    {
      name: 'Light 03',
      ratio: 0.8,
      readonly: false,
    },
  ];

  const [topPicker, setTopPicker] = useState(
    'linear-gradient(270.29deg, #40CCB2 -3.31%, rgba(64, 204, 178, 0) 101.61%)'
  );

  // const circlePickerData: CirclePickerData = {
  //   ratio: 0.5,
  //   color:
  //     '  ',
  // };

  const [storeData, setData] = useState(data);

  const [color, setColor] = useState({
    hue: 169,
    saturation: 58,
    luminosity: 53,
    alpha: 1,
  });

  const onInput = (hue, rgb) => {
    // console.log('[rgb]', rgb);
    setColor((prev) => {
      return {
        ...prev,
        hue: hue | 0,
      };
    });
  };

  function onChangeToggle(data, idx) {
    setData(
      storeData.map(({ name, ratio, readonly, dragColor }, index) => {
        if (index === idx) {
          readonly = !readonly;
        }
        return { name, ratio, readonly, dragColor };
      })
    );
  }

  function onChangeDragBar(data, idx): void {
    // TODO:
    console.log('change drag', data, idx);
  }

  function onDragbarHslChange({ratio, type}){
    console.log('onDragbarHslChange', ratio, type);
    let new_value = ratio | 0;
    if(type === HSL_S){
      setColor((prev) => {
        return {
          ...prev,
          saturation: new_value
        };
      });
    }
    if(type === HSL_L){
      setColor((prev) => {
        return {
          ...prev,
          luminosity: new_value
        };
      });
    }
    
  }

  const alphaStyles = {
    background:
      'linear-gradient(270.29deg, #40CCB2 -3.31%, rgba(64, 204, 178, 0) 101.61%)',
  };

  function onChangePicker(color) {
    console.log('color', color);
    setTopPicker(color.rgb);
  }

  return (
    <div className={styles.lighting}>
      {storeData.map(({ name, ratio, readonly, dragColor }, idx) => {
        return (
          <div className={styles.item} key={idx}>
            <div className={styles.name}>{name}</div>
            <div className={styles.drag}>
              <DragBar
                ratio={ratio}
                color={dragColor}
                readonly={readonly}
                onChange={(data) => onChangeDragBar(data, idx)}
              />
            </div>
            <div className={styles.toggle}>
              <Toggle
                checked={!readonly}
                onChange={(data) => onChangeToggle(data, idx)}
              />
            </div>
          </div>
        );
      })}
      <div className={styles.picker}>
        <div className={styles.name}>RGB Picker</div>
        <div className={styles.colorPicker}>
          <RadialColorPicker {...color} onInput={onInput} />
          <div className={styles.toggle}>
            <DragBarHsl
              ratio={color.saturation / 100}
              type={HSL_S}
              color={color}
              onChange={onDragbarHslChange}
            />
            <ToggleRadialColorPicker readonly={false} color={color} />
            <DragBarHsl 
              ratio={color.luminosity / 100}
              type={HSL_L}
              color={color}
              onChange={onDragbarHslChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
