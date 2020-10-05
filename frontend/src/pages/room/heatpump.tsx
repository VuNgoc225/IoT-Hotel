import React from 'react';
import { Toggle } from '../../components/shared/toggle';

import './heatpump.scss';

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

  return (
    <div className="heatpump">
      {bathRooms.map(({ name, isOpen }, idx) => {
        return (
          <div key={idx} className="item">
            <div className="name">{name}</div>
            <Toggle checked={isOpen} />
          </div>
        );
      })}
    </div>
  );
}
