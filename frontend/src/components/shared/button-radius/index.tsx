import React, { useState } from 'react';

import './index.scss';

export interface ButtonRadiusData {
  text: string;
  isActive?: boolean;
  onClick?: any;
}

export function ButtonRadius(props: any): JSX.Element {
  const [isActive, setIsActive] = useState(props.isActive)
  function onClick() {
    // props.onClick && props.onClick();
    setIsActive(!isActive)
  }

  return (
    <button
      className={`share-button-rectangle ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {props.text}
    </button>
  );
}
