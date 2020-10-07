import React, { useState } from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

import { ReactComponent as SleepingIcon } from '../../components/shared/icons/sleep.svg';
import { ReactComponent as RelaxIcon } from '../../components/shared/icons/relax.svg';
import { ReactComponent as CinameIcon } from '../../components/shared/icons/cinema.svg';
import { ReactComponent as CleanUpIcon } from '../../components/shared/icons/clean-up.svg';
import { ReactComponent as EmergencyIcon } from '../../components/shared/icons/emergency.svg';
import { ReactComponent as DisturbIcon } from '../../components/shared/icons/disturb.svg';

function ButtonCircleExample(): JSX.Element {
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
      isActive: true,
      text: 'Relax',
      borderColor: '#CA99FF',
    },
    {
      icon: <CinameIcon />,
      activeColor: '#FFFFFF',
      isActive: true,
      text: 'Cinema',
      borderColor: 'linear-gradient(135deg, #FF86BA 0%, #FFBCD9 100%)',
    },
    {
      icon: <CleanUpIcon />,
      activeColor: '#FFFFFF',
      isActive: true,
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

  const [buttonCircleValue, setButtonCircleValue] = useState(buttonCircles);

  function handleChangeOpen(data: ButtonCircleData): void {
    setButtonCircleValue(
      buttonCircles.map((item) => {
        item.text !== data.text && (item.isActive = false);
        item.text === data.text && (item.isActive = true);
        return item;
      })
    );
  }

  return (
    <div className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-4 p-4">
      {buttonCircleValue.map(
        ({ icon, isActive, text, borderColor, color, activeColor }, idx) => {
          return (
            <div className="flex items-center justify-center" key={idx}>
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

export default ButtonCircleExample;
