import React, { useState } from 'react';
import {
  CirclePicker,
  CirclePickerData,
} from '../../components/shared/circle-picker';
import { DragBar } from '../../components/shared/drag-bar';
import { Toggle } from '../../components/shared/toggle';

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
      ratio: 0.3,
      dragColor: 'linear-gradient(135deg, #D5D5D5 0%, #929292 100%)',
      readonly: true,
    },
    {
      name: 'Light 03',
      ratio: 0.8,
      readonly: false,
    },
  ];

  const circlePickerData: CirclePickerData = {
    ratio: 0.5,
    color:
      'linear-gradient(135.4deg, #40CBA5 13.06%, #40D0DB 27.3%, #D4D432 37.72%, #9B53B1 53.89%, #E5694A 71.77%, #C1236F 87.92%)',
  };

  const [storeData, setData] = useState(data);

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
    // console.log('change drag', data, idx);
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
        <CirclePicker
          ratio={circlePickerData.ratio}
          color={circlePickerData.color}
        />
      </div>
    </div>
  );
}
