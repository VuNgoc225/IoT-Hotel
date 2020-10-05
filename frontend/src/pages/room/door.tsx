import React from 'react';
import { ButtonRectangle } from '../../components/shared/button-rectangle';

import './door.scss';

export function Door(): JSX.Element {
  function clickOpen() {
    console.log('clicked open');
  }

  return (
    <div className="door">
      <div className="text">Entrance Door</div>
      <div className="action">
        <ButtonRectangle text="Close" />
        <ButtonRectangle text="Open" isActive={true} onClick={clickOpen} />
      </div>
    </div>
  );
}
