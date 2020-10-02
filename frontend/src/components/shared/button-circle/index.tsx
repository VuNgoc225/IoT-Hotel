import React, { useState } from 'react';

interface ButtonCircle {
  isActive: boolean;
  text?: string;
  icon: JSX.Element;
  activeIcon: JSX.Element;
}

export function ButtonCircle(props: ButtonCircle) {
  const [isActive, setActive] = useState(props.isActive);
  const [icon, setIcon] = useState(isActive ? props.activeIcon : props.icon);

  function onClick() {
    setActive(!isActive);
    setIcon(isActive ? props.icon : props.activeIcon);
  }

  return (
    <div className="w-fit-content text-center flex items-center justify-center flex-col">
      <button
        className="flex items-center justify-center w-16 h-16 rounded-full border-1 focus:outline-none"
        style={{
          borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%);',
          backgroundColor: isActive ? '#CFA3FF' : '#FFFFFF',
        }}
        onClick={onClick}
      >
        {icon}
      </button>
      <div className="mt-4">
        <p
          className="text-sm font-extrabold"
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
