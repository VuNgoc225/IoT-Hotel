import React from 'react';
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

  function onChangeToggle(data, idx): void {
    // TODO:
    // console.log('change toggle', data, idx);
  }

  function onChangeDragBar(data, idx): void {
    // TODO:
    // console.log('change drag', data, idx);
  }

  return (
    <div className={styles.lighting}>
      {data.map(({ name, ratio, readonly, dragColor }, idx) => {
        return (
          <div className={styles.item} key={idx}>
            <div className={styles.name}>{name}</div>
            <div className={styles.drag}>
              <DragBar
                ratio={ratio}
                color={dragColor}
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
    </div>
  );
}
