import React, { useEffect, useRef, useState } from 'react';
import Hammer from 'react-hammerjs';

import './index.scss';

export interface DragBarData {
  ratio: number;
  timeLeft: number;
  timeTotal: number;
  color?: string;
  readonly?: boolean;
  onChange?: any;
}

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const useHasChanged= (val: any) => {
  const prevVal = usePrevious(val)
  return prevVal !== val
}

export function DragTimeBar(props: DragBarData): JSX.Element {
  const [uiRatio, setUiRatio] = useState(0);
  const [moving, setMoving] = useState(false);

  const seekbar = useRef(null);;
  const barFill = useRef(null);;

  const hasRatioChanged = useHasChanged(props.ratio)

  useEffect(() => {
    if (hasRatioChanged && !moving) {
      setUiRatio(props.ratio*100)
    }
  });

  function clamp(number, min, max): number {
    return Math.max(min, Math.min(number, max));
  }

  function onDown(e: HammerInput): void {
    const seek: any = seekbar.current;
    const fill: any = barFill.current;
    console.log('width', seek.clientWidth)
    const p = (e.center.x - seek.offsetLeft) / seek.clientWidth;
    const width = clamp(p, 0, 1) * 100;
    fill.style.width = width + '%';
    setUiRatio(width);
    emitToParent(width);
  }
  function progress(timeleft, timetotal, $element) {
    var progressBarWidth = timeleft * $element.width() / timetotal;
    if(timeleft > 0) {
        setTimeout(function() {
            progress(timeleft - 1, timetotal, $element);
        }, 1000);
    }
  };

  function onMove(e: HammerInput): void {
    setMoving(true);
    const seek: any = seekbar.current;
    const fill: any = barFill.current;
    const p = (e.center.x - seek.offsetLeft) / seek.clientWidth;
    const width = clamp(p, 0, 1) * 100;
    fill.style.width = width + '%';
    setUiRatio(width);
    emitToParent(width);
  }

  function onEnd(e: HammerInput): void {
    setMoving(false);
  }

  function emitToParent(width) {
    props.onChange &&
      props.onChange({
        ratio: `${width}`,
      });
  }

  return (
    <div className={`share-drag-bar ${props.readonly ? 'readonly' : ''}`}>
      <Hammer
        onPress={onDown}
        onPan={onMove}
        onPanEnd={onEnd}
        options={{
          recognizers: {
            press: { time: 0 },
          },
        }}
      >
        <div className="share-drag-bar-seekbar-wrap">
          <div className="share-drag-bar-seekbar" ref={seekbar}>
            <div
              ref={barFill}
              className="share-drag-bar-fill"
              style={{
                width: `${uiRatio}%`,
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            ></div>
            <div
              className="share-drag-bar-handle"
              style={{
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            >
            </div>

            {process.env.REACT_APP_DEBUG == "true" ?
              <div className='slider-value'

              >
                {uiRatio}
              </div>
              : ''
            }

          </div>
        </div>
      </Hammer>
    </div>
  );
}
