import React, { useEffect, useRef, useState } from 'react';
import Hammer from 'react-hammerjs';
import { generateHsl, hsltoString } from '../../../helpers/color.helper'
import { HSL_S, HSL_L } from '../../../constants'

import './index.scss';

export interface DragBarHslProps {
  ratio: number;
  color: Hsl;
  readonly?: boolean;
  onChange?: any;
  type: typeof HSL_S | typeof HSL_L,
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

export function DragBarHsl(props: DragBarHslProps): JSX.Element {
  const [uiRatio, setUiRatio] = useState(0);
  const [moving, setMoving] = useState(false);
  const [bg, setBg] = useState(generateHsl(props.color, props.type));
  const [hslBg, setHslBg] = useState(hsltoString(props.color));
  

  const seekbar = useRef(null);
  const barFill = useRef(null);

  const hasRatioChanged = useHasChanged(props.ratio)

  useEffect(() => {
    if (hasRatioChanged && !moving) {
      setUiRatio(props.ratio*100)
    }
    setHslBg(hsltoString(props.color));
    setBg(generateHsl(props.color, props.type));
  }, [props.color]);

  function clamp(number, min, max): number {
    return Math.max(min, Math.min(number, max));
  }

  function onDown(e: HammerInput): void {
    const seek: any = seekbar.current;
    const fill: any = barFill.current;
    const p = (e.center.x - seek.getBoundingClientRect().x) / seek.clientWidth;
    const width = clamp(p, 0, 1) * 100;
    fill.style.width = width + '%';
    setUiRatio(width);
    emitToParent(width);
  }

  function onMove(e: HammerInput): void {
    setMoving(true);
    const seek: any = seekbar.current;
    const fill: any = barFill.current;
    const p = (e.center.x - seek.getBoundingClientRect().x) / seek.clientWidth;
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
        type: props.type
      });
  }
  // console.log("props.color.hsltoString", hsltoString(props.color));
  
  return (
    <div className={`share-drag-bar-hsl ${props.readonly ? 'readonly' : ''}`}>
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
          <div className="share-drag-bar-seekbar" ref={seekbar} style={{background: bg}}>
            <div
              ref={barFill}
              className="share-drag-bar-fill"
              style={{
                width: `${uiRatio}%`,
                ...(props.color ? { backgroundColor: `${props.color}` } : {}),
              }}
            ></div>
            <div
              className={`share-drag-bar-handle type-${props.type}`}
              style={{
                ...(props.color ? { backgroundColor: `${hslBg}`} : {}),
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
