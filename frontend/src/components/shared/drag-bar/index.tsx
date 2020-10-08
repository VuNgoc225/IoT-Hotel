import React from 'react';
import { getElementById } from '../../../utils/handle-dome';
import { uniqueId } from '../../../utils/unique';
import Hammer from 'react-hammerjs';

import './index.scss';

export interface DragBarData {
  ratio: number;
  color?: string;
  readonly?: boolean;
  onChange?: any;
}

export function DragBar(props: DragBarData): JSX.Element {
  const id = uniqueId('drag-bar-');
  let mousedown = false;

  function clamp(number, min, max): number {
    return Math.max(min, Math.min(number, max));
  }

  function onDown(e: HammerInput): void {
    mousedown = true;
    const seek = getElementById(`${id}-seekbar`);
    const fill = getElementById(`${id}-fill`);
    const p = (e.center.x - seek.offsetLeft) / seek.clientWidth;
    fill.style.width = clamp(p, 0, 1) * 100 + '%';
    emitToParent();
  }

  function onMove(e: HammerInput): void {
    if (!mousedown) return;
    const seek = getElementById(`${id}-seekbar`);
    const fill = getElementById(`${id}-fill`);
    const p = (e.center.x - seek.offsetLeft) / seek.clientWidth;
    fill.style.width = clamp(0, p, 1) * 100 + '%';
    emitToParent();
  }

  function emitToParent() {
    const fill = getElementById(`${id}-fill`);
    props.onChange &&
      props.onChange({
        ratio: fill.style.width.replace('%', ''),
      });
  }

  return (
    <div className={`share-drag-bar ${props.readonly ? 'readonly' : ''}`}>
      <Hammer
        onPress={onDown}
        onPan={onMove}
        options={{
          recognizers: {
            press: { time: 0 },
          },
        }}
      >
        <div className="share-drag-bar-seekbar-wrap">
          <div id={`${id}-seekbar`} className="share-drag-bar-seekbar">
            <div
              id={`${id}-fill`}
              className="share-drag-bar-fill"
              style={{
                width: `${props.ratio * 100}%`,
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            ></div>
            <div
              className="share-drag-bar-handle"
              style={{
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            >
              {/* {props.ratio * 100} */}
            </div>
          </div>
        </div>
      </Hammer>
    </div>
  );
}
