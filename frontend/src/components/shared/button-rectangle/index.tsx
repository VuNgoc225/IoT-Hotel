import React from 'react';

import './index.scss';

export interface ButtonRecTangle {
  text: string;
  isActive?: boolean;
  onClick?: any;
}

export function ButtonRectangle(props: any): JSX.Element {
  function onClick() {
    props.onClick && props.onClick();
  }

  return (
    <button
      className={`share-button-rectangle ${props.isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {props.text}
    </button>
  );
}
