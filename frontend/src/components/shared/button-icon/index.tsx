import React from 'react';

import './index.scss';

export interface ButtonIcon {
  src: string;
  isActive?: boolean;
  onClick?: any;
}

export function ButtonIcon(props: ButtonIcon): JSX.Element {
  function onClick() {
    props.onClick && props.onClick();
  }

  return (
    <button
      className={`button-icon ${props.isActive ? 'active' : ''}`}
      onClick={onClick}
    >
        <img src={props.src} alt=""/>
    </button>
  );
}