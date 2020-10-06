import React from 'react';
import { ButtonRectangle } from '../../components/shared/button-rectangle';

import styles from './door.module.scss';

export function Door(): JSX.Element {
  function clickOpen() {
    console.log('clicked open');
  }

  return (
    <div className={styles.door}>
      <div className={styles.text}>Entrance Door</div>
      <div className={styles.action}>
        <ButtonRectangle text="Close" />
        <ButtonRectangle text="Open" isActive={true} onClick={clickOpen} />
      </div>
    </div>
  );
}
