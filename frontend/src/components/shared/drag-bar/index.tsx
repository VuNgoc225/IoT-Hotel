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
    var fill = getElementById(`${id}-fill`);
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
        ratio: fill.style.width,
      });
  }

  return (
    <div className="share-drag-bar">
      <Hammer action={onDown} onPan={onMove}>
        <div className="seekbar-wrap">
          <div id={`${id}-seekbar`} className="seekbar">
            <div
              id={`${id}-fill`}
              className="fill"
              style={{
                width: `${props.ratio * 100}%`,
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            ></div>
            <div
              className="handle"
              style={{
                ...(props.color ? { background: `${props.color}` } : {}),
              }}
            ></div>
          </div>
        </div>
      </Hammer>
    </div>
  );
}
