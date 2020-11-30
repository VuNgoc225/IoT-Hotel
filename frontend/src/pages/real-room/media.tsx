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
import { useDispatch } from 'react-redux';
import * as actionTypes from '../../actionTypes'
import * as constants from '../../constants'

interface PlayList {
  name: string;
  singer: string;
  isActive: boolean
}

export function Media(props): JSX.Element {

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

  let dispatch = useDispatch()

  // Get context data
  const mediaContext = useContext(MediaContext) as any
  const isPlaying = mediaContext.playing

  // Topics Play media
  let device_topic_playstop = props.device.topics.find(dt => dt.type === 'media_play_stop');

  let statusPlaying = device_topic_playstop.status == "0" ? false : true;

  // Topics change volume
  let device_topic_volume = props.device.topics.find(dt => dt.type === 'media_volume');
  let device_topic_skip = props.device.topics.find(dt => dt.type === 'media_skip');

  function onChangeDragBar(data): void {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_volume.cmd_topic,
          status: data.ratio,
          topic_type: "media_volume"
      }
    })
  }

  const handleMute = () => {
    mediaContext.handleChangeVolume(0)
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_volume.cmd_topic,
          status: 0,
          topic_type: "media_volume"
      }
    })
  }

  const handleMaxVolume = () => {
    mediaContext.handleChangeVolume(100)
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_volume.cmd_topic,
          status: 100,
          topic_type: "media_volume"
      }
    })
  }

  const handleClickPlay = () => {
    mediaContext.handlePlay()
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_playstop.cmd_topic,
          status: statusPlaying ? "1" : "0",
          topic_type: "media_play_stop"
      }
    })
  }

  const handleClickNext = () => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_skip.cmd_topic,
          status: constants.MEDIA_CMD_MESSAGE_FORWARD,
          topic_type: "media_skip"
      }
    })
  }

  const handleClickPrev= () => {
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: device_topic_skip.cmd_topic,
          status: constants.MEDIA_CMD_MESSAGE_BACKWARD,
          topic_type: "media_skip"
      }
    })
  }

  return (
    <div className={styles.media}>

      <MediaPlayer devices={props.devices} />

      <div className="media-control">

        {/* Sound */}
        <div className="sound">
          <button
            className="soundBtn"
            onClick={handleMute}
          >
            <img src={process.env.REACT_APP_PUBLIC_URL + "/icons/speak_min.svg"} alt="" />
          </button>
          <div className="drag">
            <DragBar
              ratio={mediaContext.volume}
              onChange={(data) => onChangeDragBar(data)}
            />
          </div>
          <button
            className="soundBtn"
            onClick={handleMaxVolume}
          ><img src={process.env.REACT_APP_PUBLIC_URL + "/icons/speak_max.svg"} alt="" /></button>
        </div>

        {/* Player */}
        <div className="player">
          <div className="playerThumb">
            <img className={`spin ${mediaContext.playing ? 'playing' : 'pause'}`} src={process.env.REACT_APP_PUBLIC_URL + "/icons/cover.svg"} alt="" />
          </div>

          {/* <div className="playerInfor">
                  <h6>Floating Flow</h6>
                  <p>Foxtail Grasss</p>
              </div> */}

        </div>

        {/* Time */}
        {/* <div className="time">
              <div className="timeText">
                  00:00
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
                  04:26
          </div>
          </div> */}

        {/* Control player */}
        <div className="controlPlayer">
          {/* <button
                  className={`${mediaContext.shuffle ? 'active' : ''}`}
                  onClick={mediaContext.handleChangeShuffle}
              >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="22" viewBox="0 0 24 22" fill="none">
                      <path d="M20.3525 0.255502C20.0291 -0.0850565 19.5038 -0.0852483 19.1804 0.255412C18.8578 0.594781 18.8579 1.14443 19.1804 1.48392L21.1766 3.58603L18.2618 3.58603C16.54 3.59055 14.919 4.44142 13.8788 5.88437L11.2478 9.55362L8.61642 5.88384C7.57622 4.44089 5.95494 3.59055 4.23297 3.58603H0.82793C0.368804 3.58603 0 3.9773 0 4.45574C0 4.93418 0.368804 5.32545 0.82793 5.32545H4.23249C5.43436 5.32873 6.56684 5.92237 7.29435 6.93141L10.2112 10.999L7.29435 15.067C6.56677 16.076 5.43432 16.6695 4.23236 16.6726H0.82793C0.368805 16.6726 0 17.0639 0 17.5423C0 18.0208 0.368804 18.412 0.82793 18.412H4.23336C5.95533 18.4075 7.57636 17.5567 8.61656 16.1137L11.2478 12.4447L13.8792 16.1145C14.9194 17.5574 16.5407 18.4078 18.2626 18.4123H21.1767L19.1806 20.5136C18.9706 20.7332 18.8885 21.0536 18.9644 21.3537C19.0404 21.6539 19.2635 21.89 19.5511 21.9706C19.8383 22.0512 20.1446 21.9633 20.3533 21.7417L23.758 18.1565C24.0796 17.818 24.0804 17.2706 23.7606 16.9308L20.3569 13.3165L20.3558 13.3154C20.1489 13.0911 19.8425 13 19.5534 13.079C19.2639 13.1579 19.0385 13.3941 18.9616 13.696C18.8848 13.9972 18.9676 14.3188 19.1787 14.5385L19.1799 14.5398L21.1885 16.6726H18.263C17.0611 16.6695 15.9284 16.0757 15.2008 15.0667L12.2842 10.999L15.201 6.9311C15.9285 5.92212 17.0608 5.32873 18.2627 5.32545H21.1883L19.1778 7.46047C18.8567 7.80134 18.8589 8.35089 19.1826 8.68884C19.5076 9.02822 20.0329 9.02569 20.3551 8.68374L23.7605 5.0673C24.0806 4.72753 24.0798 4.17985 23.7582 3.84144L20.3525 0.255502Z" fill="#333333" />
                  </svg>
              </button> */}

          <div className="flexCenter">
            <button type="button" className="btnPrev" onClick={() => handleClickPrev()}>
              <img src={process.env.REACT_APP_PUBLIC_URL + "/icons/prev.svg"} alt="" />
            </button>
            <button className="btnPlay" onClick={() => handleClickPlay()}>
              {
                !mediaContext.playing ? <img style={{ marginLeft: "0.3rem" }} src={process.env.REACT_APP_PUBLIC_URL + "/icons/play.svg"} alt="" /> : <img src={process.env.REACT_APP_PUBLIC_URL + "/icons/pause.svg"} alt="" />
              }
            </button>
            <button className="btnNext" onClick={() => handleClickNext()}>
              <svg xmlns="http://www.w3.org/2000/svg" width="27" height="28" viewBox="0 0 27 28" fill="none">
                <path d="M23 11.681C22.7039 11.2514 22.1623 10.8672 21.6828 10.5567L6.42703 0.677522C3.6643 -1.11155 0 0.851597 0 4.12081V23.8792C0 27.1484 3.6643 29.1115 6.42703 27.3225L21.6828 17.4433C22.1623 17.1328 22.7039 16.7486 23 16.319V24.9327C23 26.0688 23.776 26.9897 24.9231 26.9897C26.0701 26.9897 27 26.0688 27 24.9327V3C27 1.86395 26.0701 0.943006 24.9231 0.943006C23.776 0.943006 23 1.86395 23 3L23 11.681Z" fill="url(#paint0_linear)" />
                <defs>
                  <linearGradient id="paint0_linear" x1="40.5" y1="14" x2="12.5185" y2="40.9822" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#71E0FF" />
                    <stop offset="1" stopColor="#00BFF5" />
                  </linearGradient>
                </defs>
              </svg>
            </button>
          </div>

          {/* <button
                  className={`btnRepeat ${mediaContext.repeat ? 'active' : ''}`}
                  onClick={mediaContext.handleChangeRepeat}
              >
                  <span>A</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="20" viewBox="0 0 24 20" fill="none">
                      <path fillRule="evenodd" clipRule="evenodd" d="M6.14292 2.57024H16.663C20.7086 2.57024 24 5.95198 24 10.1087C24 10.6009 23.6116 11 23.1325 11C22.6535 11 22.265 10.601 22.265 10.1087C22.265 6.93486 19.752 4.35283 16.663 4.35283H6.14292V5.72956C6.14292 6.64666 5.17446 7.21971 4.40267 6.76189L0.579317 4.49381C-0.193786 4.03519 -0.192426 2.88693 0.579317 2.42916L4.40267 0.161133C5.17572 -0.297492 6.14292 0.27786 6.14292 1.19346V2.57024ZM18.7808 13.2382L22.4448 15.5062C23.1857 15.9649 23.1844 17.1131 22.4448 17.5708L18.7807 19.8389C18.0399 20.2975 17.113 19.7221 17.113 18.8065V17.4298H7.03132C3.15427 17.4298 1.16514e-08 14.0481 1.16514e-08 9.8913C1.16514e-08 9.39909 0.372191 9 0.831332 9C1.29043 9 1.66266 9.39904 1.66266 9.8913C1.66266 13.0651 4.07101 15.6472 7.03127 15.6472H17.1131V14.2705C17.1131 13.3533 18.0412 12.7803 18.7808 13.2382Z" fill="#333333"/>
                  </svg>
              </button> */}

        </div>
      </div>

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
