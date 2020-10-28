import React, { useState } from 'react';
import { propTypes } from 'react-bootstrap/esm/Image';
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

  const [storeData, setData] = useState(bathRooms);


  function onChangeToggle(data, idx) {
    setData(
      storeData.map(({ name, isOpen}, index) => {
        if (index === idx) {
          isOpen = !isOpen;
        }
        return { name, isOpen };
      })
    );
  }
  return (
    <div className={styles.heatpump}>
      {storeData.map(({ name, isOpen }, idx) => {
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
