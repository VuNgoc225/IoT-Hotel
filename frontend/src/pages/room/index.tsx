import React from 'react';
import { Accordion, AccordionData } from '../../components/shared/accordion';
import { AirCondition } from './air-condition';
import { Curtain } from './curtain';
import { Door } from './door';
import { Heatpump } from './heatpump';
import { Lighting } from './lighting';
import { Scenario } from './scenario';

import styles from './index.module.scss';

function Room(): JSX.Element {
  const menus: AccordionData[] = [
    {
      title: 'Scenario',
      content: Scenario(),
      isOpen: false,
    },
    {
      title: 'Door',
      content: Door(),
      isOpen: false,
    },
    {
      title: 'Lighting',
      content: Lighting(),
      isOpen: false,
    },
    {
      title: 'Air Condition',
      content: AirCondition(),
      isOpen: false,
    },
    {
      title: 'Curtain',
      content: Curtain(),
      isOpen: false,
    },
    {
      title: 'Heatpump',
      content: Heatpump(),
      isOpen: false,
    },
  ];

  function handleChangeOpen(data: AccordionData): void {
    // TODO:
  }

  return (
    <div className={styles.roomPage}>
      {menus.map(({ title, content, isOpen }, idx) => {
        return (
          <div key={idx}>
            <Accordion
              title={title}
              content={content}
              isOpen={isOpen}
              onChange={handleChangeOpen}
            />
          </div>
        );
      })}
    </div>
  );
}

export default Room;
