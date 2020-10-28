import React from 'react';
import { DragBar } from '../drag-bar';
import { DragTimeBar } from '../timer-bar';

import './index.scss';

export interface dataMedia {
  time: number;
  random?: boolean;
  repeat?: boolean;
  isPlaying?: boolean;
  onClick?: any;
}

export function MediaPlayer(props: dataMedia): JSX.Element {
  function onClick() {
    props.onClick && props.onClick();
  }
  function onChangeDragBar(data): void {
    // TODO:
    console.log('change drag', data);
  }
  return (
    <div className="media-control">
        {/* Sound */}
        <div className="sound">
            <button className="soundBtn"><img src="/icons/speak_min.svg" alt=""/></button>
            <div className="drag">
            <DragBar
                ratio={0}
                onChange={(data) => onChangeDragBar(data)}
            />
            </div>
            <button className="soundBtn"><img src="/icons/speak_max.svg" alt=""/></button>
        </div>
        
        {/* Player */}
        <div className="player">
            <div className="playerThumb">
                <img className={`${props.isPlaying ? 'spin' : ''}`} src="/icons/cover.svg" alt=""/>
            </div>
            <div className="playerInfor">
            <h6>Floating Flow</h6>
            <p>Foxtail Grasss</p>
            </div>
        </div>

        {/* Time */}
        <div className="time">
            <div className="timeText">
            00.00
            </div>
            <div className="drag">
            <DragTimeBar
                timeLeft={240}
                timeTotal={240}
                ratio={0.7}
                color={'linear-gradient(135deg, #FFE28A 0%, #FFC518 100%)'}
                onChange={(data) => onChangeDragBar(data)}
            />
            </div>
            <div className="timeText">
            04.26
            </div>
        </div>

        {/* Control player */}
        <div className="controlPlayer">
            <button>
            <img src="/icons/random.svg" alt=""/>
            </button>
            <div className="flexCenter">
            <button className="btnPrev">
                <img src="/icons/prev.svg" alt=""/>
            </button>
            <button className="btnPlay" onClick={onClick}>
                {
                    !props.isPlaying?<img style={{marginLeft:"0.3rem"}} src="/icons/play.svg" alt=""/>:<img src="/icons/pause.svg" alt=""/>
                }
            </button>
            <button className="btnNext">
                <img src="/icons/next.svg" alt=""/>
            </button>
            </div>
            <button className="btnRepeat">
            <span>A</span>
            <img src="/icons/repeat.svg" alt=""/>
            </button>
        </div>
    </div>
  );
}