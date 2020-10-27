import classes from '*.module.css';
import React, { useState } from 'react';
import { Accordion } from '../../components/shared/accordion';
import { AccordionArrow } from '../../components/shared/accordion-arrow';
import { DragBar } from '../../components/shared/drag-bar';
import { DragTimeBar } from '../../components/shared/timer-bar';

import styles from './media.module.scss';

interface PlayList {
  name: string;
  singer: string
}

export function Media(): JSX.Element {

  const playList: PlayList[] = [
    {
      name: 'Floating Flow',
      singer: 'Foxtail Grasss',
    },
    {
      name: 'In beautiful Landscape',
      singer: '許嵩',
    },
    {
      name: 'Path Of The Wind',
      singer: 'Joe Hisaishi',
    },
    {
      name: 'Flavored Coffee',
      singer: 'Soulful Relaxed',
    },
    {
      name: 'Kishi Ou No Hokori',
      singer: 'Fate/Stay Night',
    },
    {
      name: 'Lost Painting',
      singer: 'Michiru Yamane',
    },
    {
      name: 'Lost Garden',
      singer: 'Michiru Yamane',
    }
  ];

  const [storeData, setData] = useState(playList);


  function onChangeToggle(data, idx) {
    // setData(
    //   storeData.map(({ name, isOpen}, index) => {
    //     if (index === idx) {
    //       isOpen = !isOpen;
    //     }
    //     return { name, isOpen };
    //   })
    // );
  }
  function onChangeDragBar(data): void {
    // TODO:
    console.log('change drag', data);
  }
  return (
    <div className={styles.media}>

      {/* Sound */}
      <div className={styles.sound}>
        <button className={styles.soundBtn}><img src="/icons/speak_min.svg" alt=""/></button>
        <div className={styles.drag}>
          <DragBar
            ratio={0}
            onChange={(data) => onChangeDragBar(data)}
          />
        </div>
        <button className={styles.soundBtn}><img src="/icons/speak_max.svg" alt=""/></button>
      </div>
      
      {/* Player */}
      <div className={styles.player}>
        <div className={styles.playerThumb}>
            <img className={styles.spin} src="/icons/cover.svg" alt=""/>
        </div>
        <div className={styles.playerInfor}>
          <h6>Floating Flow</h6>
          <p>Foxtail Grasss</p>
        </div>
      </div>

      {/* Time */}
      <div className={styles.time}>
        <div className={styles.timeText}>
          00.00
        </div>
        <div className={styles.drag}>
          <DragTimeBar
            timeLeft={240}
            timeTotal={240}
            ratio={0.7}
            color={'linear-gradient(135deg, #FFE28A 0%, #FFC518 100%)'}
            onChange={(data) => onChangeDragBar(data)}
          />
        </div>
        <div className={styles.timeText}>
          04.26
        </div>
      </div>

      {/* Control player */}
      <div className={styles.controlPlayer}>
        <button>
          <img src="/icons/random.svg" alt=""/>
        </button>
        <div className={styles.flexCenter}>
          <button className={styles.btnPrev}>
            <img src="/icons/prev.svg" alt=""/>
          </button>
          <button className={styles.btnPlay}>
            <img src="/icons/play.svg" alt=""/>
          </button>
          <button className={styles.btnNext}>
            <img src="/icons/next.svg" alt=""/>
          </button>
        </div>
        <button>
          <img src="/icons/repeat.svg" alt=""/>
        </button>
      </div>

      {/* Playlist */}
      <AccordionArrow
        title={`Playlist`}
        isOpen={true}
        onChange={() => {}}
      >
        <div className={styles.scenario}>
          {playList.map(
            (
              { name, singer },
              idx
            ) => {
              return (
                <div className={styles.item} key={idx}>
                  <div className={styles.icon}>
                    <img src="/icons/music.svg" alt=""/>
                  </div>
                  <div className={styles.content}>
                    <h6>{name}</h6>
                    <p>{singer}</p>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </AccordionArrow>
    </div>
  );
}
