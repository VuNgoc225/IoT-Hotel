import React, { useState } from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';
import { CinemaIcon } from '../../components/shared/icons/cinema';
import { CleanUpIcon } from '../../components/shared/icons/clean-up';
import { DisturbIcon } from '../../components/shared/icons/disturb';
import { EmergencyIcon } from '../../components/shared/icons/emergency';
import { MoonIcon } from '../../components/shared/icons/moon';
import { RelaxIcon } from '../../components/shared/icons/relax';

function ButtonCircleExample(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      icon: MoonIcon({ color: '' }),
      activeIcon: MoonIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Sleeping',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      icon: RelaxIcon({
        color: '#64D5FC',
      }),
      activeIcon: RelaxIcon({ color: '' }),
      isActive: false,
      text: 'Relax',
      borderColor: '#CA99FF',
    },
    {
      icon: CinemaIcon({
        color: '',
      }),
      activeIcon: CinemaIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Cinema',
      borderColor: 'linear-gradient(135deg, #FF86BA 0%, #FFBCD9 100%)',
    },
    {
      icon: CleanUpIcon({
        color: '',
      }),
      activeIcon: CleanUpIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Clean Up',
      borderColor: 'linear-gradient(135deg, #2CD8CB 0%, #41EEE1 100%)',
    },
    {
      icon: EmergencyIcon({ color: '' }),
      activeIcon: EmergencyIcon({ color: '#FFFFFF' }),
      isActive: false,
      text: 'Emergency',
      borderColor: 'linear-gradient(130.1deg, #E9BA30 8.57%, #FFD864 91.21%)',
    },
    {
      icon: DisturbIcon({ color: '' }),
      activeIcon: DisturbIcon({ color: '#FFFFFF' }),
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
        ({ icon, activeIcon, isActive, text, borderColor }, idx) => {
          return (
            <div className="flex items-center justify-center" key={idx}>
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

export default ButtonCircleExample;
