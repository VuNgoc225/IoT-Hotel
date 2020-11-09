import React from 'react';
import { Accordion, AccordionData } from '../../components/shared/accordion';
import { AirCondition } from './air-condition';
import { Curtain } from './curtain';
import { Door } from './door';
import { Heatpump } from './heatpump';
import { Lighting } from './lighting';
import { ScenarioList } from './scenarioList';

import styles from './index.module.scss';

function Room(): JSX.Element {
  const menus: AccordionData[] = [
    {
      title: 'Scenario',
      children: ScenarioList(),
      isOpen: false,
    },
    {
      title: 'Door',
      children: Door(),
      isOpen: false,
    },
    {
      title: 'Lighting',
      children: Lighting(),
      isOpen: false,
    },
    // {
    //   title: 'Air Condition',
    //   children: AirCondition(),
    //   isOpen: true,
    // },
    // {
    //   title: 'Curtain',
    //   children: Curtain(),
    //   isOpen: false,
    // },
    {
      title: 'Heatpump',
      children: Heatpump(),
      isOpen: false,
    },
  ];

  function handleChangeOpen(data: AccordionData): void {
    // TODO:
  }

  return (
    <div className={styles.roomPage}>
      {menus.map(({ title, children, isOpen }, idx) => {
        return (
          <div key={idx}>
            <Accordion
              title={title}
              isOpen={isOpen}
              onChange={handleChangeOpen}
            >
              {children}
            </Accordion>
          </div>
        );
      })}
    </div>
  );
}

export default Room;
