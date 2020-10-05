import React, { useEffect, useState } from 'react';

import './index.scss';
export interface ButtonCircleData {
  isActive: boolean;
  icon: JSX.Element;
  activeIcon: JSX.Element;
  borderColor?: string;
  text?: string;
  onChange?: any;
}

export function ButtonCircle(props: ButtonCircleData): JSX.Element {
  const [isActive, setActive] = useState(props.isActive);
  const [icon, setIcon] = useState(isActive ? props.activeIcon : props.icon);

  useEffect(() => {
    setActive(props.isActive);
    setIcon(props.isActive ? props.activeIcon : props.icon);
  }, [props.isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  function onClick() {
    setActive(!isActive);
    setIcon(isActive ? props.icon : props.activeIcon);
    props.onChange &&
      props.onChange({
        isActive: !isActive,
        text: props.text,
      });
  }

  return (
    <div className="button-circle">
      <div
        className="button-circle-icon"
        style={{
          background:
            isActive || !props.borderColor
              ? 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)'
              : props.borderColor,
        }}
      >
        <button
          style={{
            backgroundColor: isActive ? '#CFA3FF' : '#FFFFFF',
          }}
          onClick={onClick}
        >
          {icon}
        </button>
      </div>
      <div className="button-circle-text">
        <p
          style={{
            color: !isActive ? '#333333' : '#C48EFF',
          }}
        >
          {props.text}
        </p>
      </div>
    </div>
  );
}
