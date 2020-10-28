import classes from '*.module.css';
import React, { useContext, useState } from 'react';
import { Accordion } from '../../components/shared/accordion';
import { AccordionArrow } from '../../components/shared/accordion-arrow';
import { DragBar } from '../../components/shared/drag-bar';
import { DragTimeBar } from '../../components/shared/timer-bar';
import { MediaItem } from '../../components/shared/media-item';

import styles from './media.module.scss';
import { MediaPlayer } from '../../components/shared/media-player';
import { flatMap } from 'lodash';
import { MediaContext } from '../../context/media-context';

interface PlayList {
  name: string;
  singer: string;
  isActive: boolean
}

export function Media(): JSX.Element {

  const playList: PlayList[] = [
    {
      name: 'Floating Flow',
      singer: 'Foxtail Grasss',
      isActive: true
    },
    {
      name: 'In beautiful Landscape',
      singer: '許嵩',
      isActive: false
    },
    {
      name: 'Path Of The Wind',
      singer: 'Joe Hisaishi',
      isActive: false
    },
    {
      name: 'Flavored Coffee',
      singer: 'Soulful Relaxed',
      isActive: false
    },
    {
      name: 'Kishi Ou No Hokori',
      singer: 'Fate/Stay Night',
      isActive: false
    },
    {
      name: 'Lost Painting',
      singer: 'Michiru Yamane',
      isActive: false
    },
    {
      name: 'Lost Garden',
      singer: 'Michiru Yamane',
      isActive: false
    }
  ];
  const [playing, setPlaying] = useState(false)
  const [storeData, setData] = useState(playList);
  
  // Get context data
  const mediaContext = useContext(MediaContext)

  const playMedia = () => {
    setPlaying(!playing)
  }
  const handleClick = () => {
    console.log('clicked');
  }

  function onChangeDragBar(data): void {
    // TODO:
    console.log('change drag', data);
  }
  
  return (
    <div className={styles.media}>

      <MediaPlayer />

      {/* Playlist */}
      {/* <AccordionArrow
        title={`Playlist`}
        isOpen={true}
        onChange={() => {}}
      >
        <div className={styles.scenario}>
          {playList.map(
            (
              { name, singer, isActive },
              idx
            ) => {
              return (
                <div className={styles.item} key={idx}>
                  <MediaItem 
                    name={name}
                    singer={singer}
                    isActive={isActive}
                    onClick={handleClick}
                  />
                </div>
              );
            }
          )}
        </div>
      </AccordionArrow> */}
    </div>
  );
}
