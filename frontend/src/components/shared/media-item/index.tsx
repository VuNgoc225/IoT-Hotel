import React from 'react';

import './index.scss';

export interface dataInfor {
  name: string;
  singer: string;
  isActive?: boolean;
  onClick?: any;
}

export function MediaItem(props: dataInfor): JSX.Element {
  function onClick() {
    props.onClick && props.onClick();
  }

  return (
    <div className={`media-item ${props.isActive ? 'active' : ''}`} onClick={onClick}>
        <div className="playing">
            <img src="/icons/ic_sound.svg" alt=""/>
        </div>
        <div className="icon">
            <img src="/icons/music.svg" alt=""/>
        </div>
        <div className="content">
            <h6>{props.name}</h6>
            <p>{props.singer}</p>
        </div>
    </div>
  );
}