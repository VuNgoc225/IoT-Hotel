import React from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import { CloseIcon } from '../../components/shared/icons/close';
import { OpenIcon } from '../../components/shared/icons/open';
import { StopIcon } from '../../components/shared/icons/stop';

import styles from './curtain.module.scss';

export function Curtain(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      icon: OpenIcon({ color: '#64D5FC' }),
      activeIcon: OpenIcon({ color: '' }),
      isActive: true,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
    },
    {
      icon: CloseIcon({ color: '' }),
      activeIcon: CloseIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      icon: StopIcon({ color: '' }),
      activeIcon: StopIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Stop',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
  ];

  function handleChangeOpen(): void {
    // TODO:
  }

  return (
    <div className={styles.curtain}>
      {buttonCircles.map(
        ({ icon, activeIcon, isActive, text, borderColor }, idx) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
                activeIcon={activeIcon}
                isActive={isActive}
                text={text}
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
