import React, { useEffect, useRef, useState } from 'react';
import Hammer from 'react-hammerjs';

import './index.scss';

interface Hsl {
    h: number,
    s?: number,
    l?: number,
}

export interface DragBarHslProps {
  ratio: number;
  color?: string;
  readonly?: boolean;
  onChange?: any;
  type: 's' | 'l',
  hsl: Hsl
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
  const [bg, setBg] = useState(generateHsl(props.hsl));
  

  const seekbar = useRef(null);
  const barFill = useRef(null);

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
      });
  }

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

function generateHsl(hsl: Hsl){
    let color_range = [0, 20, 40, 60, 80, 100];
    if(hsl.s){
        return color_range.reduce((acc, l, idx) => {
            if(idx === color_range.length - 1){
                return acc += `hsl(${hsl.h}, ${hsl.s}%, ${l}%))`
            }
            return acc += `hsl(${hsl.h}, ${hsl.s}%, ${l}%),`
        }, 'linear-gradient(to right, ');
    }
    if(hsl.l){
        return color_range.reduce((acc, s, idx) => {
            if(idx === color_range.length - 1){
                return acc += `hsl(${hsl.h}, ${s}%, ${hsl.l}%))`
            }
            return acc += `hsl(${hsl.h}, ${s}%, ${hsl.l}%),`
        }, 'linear-gradient(to right, ')
    }
}