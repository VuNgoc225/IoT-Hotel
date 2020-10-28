import React from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import styles from './curtain.module.scss';

export function Curtain(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      url: '/icons/open.svg',
      color: '#CFA3FF',
      isActive: false,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
      isFlash: true
    },
    {
      url: '/icons/close.svg',
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      isFlash: true
    },
    {
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Stop',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
      url: '/icons/stop.svg',
      isFlash: true
    },
  ];

  function handleChangeOpen(): void {
    // TODO:
  }

  return (
    <div className={styles.curtain}>
      {buttonCircles.map(
        (
          { url, isActive, text, borderColor, color, activeColor, alt, isFlash },
          idx
        ) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                url={url}
                color={color}
                activeColor={activeColor}
                isActive={isActive}
                text={text}
                isFlash={isFlash}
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
