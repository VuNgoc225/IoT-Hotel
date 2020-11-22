import React from 'react';
import { AccordionData } from '../../components/shared/accordion';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import styles from './scenario.module.scss';

export function ScenarioList(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      text: 'Sleeping',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/sleep.svg',
      alt: 'sleep image',
    },
    {
      color: '#CFA3FF',
      isActive: true,
      text: 'Relax',
      borderColor: '#CA99FF',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/relax.svg',
    },
    {
      text: 'Cinema',
      borderColor: 'linear-gradient(135deg, #FF86BA 0%, #FFBCD9 100%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/cinema.svg',
    },
    {
      text: 'Clean Up',
      borderColor: 'linear-gradient(135deg, #2CD8CB 0%, #41EEE1 100%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/clean-up.svg',
    },
    {
      text: 'Emergency',
      borderColor: 'linear-gradient(130.1deg, #E9BA30 8.57%, #FFD864 91.21%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/emergency.svg',
    },
    {
      text: 'Do Not Disturb',
      borderColor: 'linear-gradient(138.76deg, #FF5858 0%, #FFABAB 107.49%)',
      icon: process.env.REACT_APP_PUBLIC_URL + '/icons/disturb.svg',
    },
  ];

  function handleChangeOpen(data: AccordionData): void {
    // TODO:
    // console.log('clicked', data);
  }

  return (
    <div className={styles.scenario}>
      {buttonCircles.map(
        (
          { icon, isActive, text, borderColor, color, activeColor, alt },
          idx
        ) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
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
  );
}
