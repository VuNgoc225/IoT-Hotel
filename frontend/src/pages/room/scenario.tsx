import React from 'react';
import { AccordionData } from '../../components/shared/accordion';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import styles from './scenario.module.scss';

import { ReactComponent as SleepingIcon } from './../../components/shared/icons/sleep.svg';
import { ReactComponent as RelaxIcon } from './../../components/shared/icons/relax.svg';
import { ReactComponent as CinameIcon } from './../../components/shared/icons/cinema.svg';
import { ReactComponent as CleanUpIcon } from './../../components/shared/icons/clean-up.svg';
import { ReactComponent as EmergencyIcon } from './../../components/shared/icons/emergency.svg';
import { ReactComponent as DisturbIcon } from './../../components/shared/icons/disturb.svg';

export function Scenario(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      icon: <SleepingIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Sleeping',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      icon: <RelaxIcon />,
      activeColor: '#FFFFFF',
      color: '#CFA3FF',
      isActive: true,
      text: 'Relax',
      borderColor: '#CA99FF',
    },
    {
      icon: <CinameIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Cinema',
      borderColor: 'linear-gradient(135deg, #FF86BA 0%, #FFBCD9 100%)',
    },
    {
      icon: <CleanUpIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Clean Up',
      borderColor: 'linear-gradient(135deg, #2CD8CB 0%, #41EEE1 100%)',
    },
    {
      icon: <EmergencyIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Emergency',
      borderColor: 'linear-gradient(130.1deg, #E9BA30 8.57%, #FFD864 91.21%)',
    },
    {
      icon: <DisturbIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Do Not Disturb',
      borderColor: 'linear-gradient(138.76deg, #FF5858 0%, #FFABAB 107.49%)',
    },
  ];

  function handleChangeOpen(data: AccordionData): void {
    // TODO:
    // console.log('clicked', data);
  }

  return (
    <div className={styles.scenario}>
      {buttonCircles.map(
        ({ icon, isActive, text, borderColor, color, activeColor }, idx) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
                isActive={isActive}
                text={text}
                color={color}
                activeColor={activeColor}
                borderColor={borderColor}
                onChange={handleChangeOpen}
              />
            </div>
          );
        }
      )}
    </div>
  );
}
