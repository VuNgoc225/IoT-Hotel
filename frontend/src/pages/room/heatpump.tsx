import React from 'react';
import { Toggle, ToggleData } from '../../components/shared/toggle';

import styles from './heatpump.module.scss';

interface BathRoom {
  name: string;
  isOpen: boolean;
}

export function Heatpump(): JSX.Element {
  const bathRooms: BathRoom[] = [
    {
      name: 'Bath Room 01',
      isOpen: true,
    },
    {
      name: 'Bath Room 02',
      isOpen: false,
    },
    {
      name: 'Bath Room 03',
      isOpen: true,
    },
  ];

  function onChangeToggle(data: ToggleData, idx: number): void {
    // TODO:
    // console.log('on change toggle', data);
  }

  return (
    <div className={styles.heatpump}>
      {bathRooms.map(({ name, isOpen }, idx) => {
        return (
          <div key={idx} className={styles.item}>
            <div className={styles.name}>{name}</div>
            <Toggle
              checked={isOpen}
              onChange={(data) => onChangeToggle(data, idx)}
            />
          </div>
        );
      })}
    </div>
  );
}
