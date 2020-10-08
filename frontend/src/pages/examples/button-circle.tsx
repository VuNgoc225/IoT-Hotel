import React, { useState } from 'react';
import {
  ButtonCircle,
  ButtonCircleData,
} from '../../components/shared/button-circle';

function ButtonCircleExample(): JSX.Element {
  const buttonCircles: ButtonCircleData[] = [
    {
      url: '/icons/sleep.svg',
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Sleeping',
      borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
    },
    {
      url: '/icons/relax.svg',
      color: '#CA99FF',
      isActive: true,
      text: 'Relax',
      borderColor: '#CA99FF',
    },
    {
      activeColor: '#FFFFFF',
      isActive: true,
      text: 'Cinema',
      borderColor: 'linear-gradient(135deg, #FF86BA 0%, #FFBCD9 100%)',
      url: '/icons/cinema.svg',
    },
    {
      activeColor: '#FFFFFF',
      isActive: true,
      text: 'Clean Up',
      borderColor: 'linear-gradient(135deg, #2CD8CB 0%, #41EEE1 100%)',
      url: '/icons/clean-up.svg',
    },
    {
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Emergency',
      borderColor: 'linear-gradient(130.1deg, #E9BA30 8.57%, #FFD864 91.21%)',
      url: '/icons/emergency.svg',
    },
    {
      activeColor: '#FFFFFF',
      isActive: false,
      text: 'Do Not Disturb',
      borderColor: 'linear-gradient(138.76deg, #FF5858 0%, #FFABAB 107.49%)',
      url: '/icons/disturb.svg',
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
        ({ url, isActive, text, borderColor, color, activeColor }, idx) => {
          return (
            <div className="flex items-center justify-center" key={idx}>
              <ButtonCircle
                url={url}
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
