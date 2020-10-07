import React from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import { ReactComponent as CloseIcon } from '../../components/shared/icons/close.svg';
import { ReactComponent as OpenIcon } from '../../components/shared/icons/open.svg';
import { ReactComponent as StopIcon } from '../../components/shared/icons/stop.svg';

import styles from './curtain.module.scss';

export function Curtain(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      icon: <OpenIcon />,
      color: '#CFA3FF',
      isActive: true,
      text: 'Open',
      borderColor: 'linear-gradient(135deg, #71E0FF 0%, #00BFF5 100%)',
    },
    {
      icon: <CloseIcon />,
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Close',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      icon: <StopIcon />,
      activeColor: '#FFFFFF',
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
        ({ icon, isActive, text, borderColor, color, activeColor }, idx) => {
          return (
            <div className={styles.item} key={idx}>
              <ButtonCircle
                icon={icon}
                color={color}
                activeColor={activeColor}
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
