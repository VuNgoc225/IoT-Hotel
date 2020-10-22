import React from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import styles from './curtain.module.scss';

export function Curtain(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      icon: '/icons/open.svg',
      color: '#CFA3FF',
      isActive: true,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
    },
    {
      icon: '/icons/close.svg',
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Stop',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      icon: '/icons/stop.svg',
    },
  ];

  function handleChangeOpen(): void {
    // TODO:
  }

  return (
    <div className={styles.curtain}>
      {buttonCircles.map(
        (
          { icon, isActive, text, borderColor, color, activeColor, alt },
          idx
        ) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
                color={color}
                activeColor={activeColor}
                isActive={isActive}
                text={text}
                alt={alt}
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
