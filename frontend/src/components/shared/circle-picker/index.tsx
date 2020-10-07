import React from 'react';
import { getElementById } from '../../../utils/handle-dome';
import { uniqueId } from '../../../utils/unique';
import Hammer from 'react-hammerjs';

import './index.scss';

export interface CirclePickerData {
  ratio: number;
  color?: string;
  readonly?: boolean;
  onChange?: any;
}

export function CirclePicker(props: CirclePickerData): JSX.Element {
  const id = uniqueId('circle-picker-');
  let mousedown = false;
  let circle;
  let picker;
  let pickerCircle;
  let center;

  setTimeout(() => {
    circle = getElementById(id);
    picker = getElementById(`${id}-axis`);
    pickerCircle = getElementById(`${id}-pivot`);
    const rect = circle.getBoundingClientRect();
    center = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }, 10);

  function onDown(event) {
    updatePosition(event);
  }

  function onMove(event) {
    updatePosition(event);
  }

  function updatePosition(event: HammerInput) {
    const transform = (function () {
      const prefs = ['t', 'WebkitT', 'MozT', 'msT', 'OT'];
      const style = document.documentElement.style;
      let p: any;
      for (let i = 0, len = prefs.length; i < len; i++) {
        if ((p = prefs[i] + 'ransform') in style) return p;
      }
      alert('your browser doesnt support css transforms!');
    })();

    picker.style[transform] =
      'rotate(' + rotate(event.center.x, event.center.y) + 'deg)';
  }

  function rotate(x, y) {
    const deltaX = x - center.x,
      deltaY = y - center.y,
      angle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI;
    return angle;
  }

  return (
    <Hammer
      onPress={onDown}
      onPan={onMove}
      options={{
        recognizers: {
          press: { time: 0 },
        },
      }}
    >
      <div id={id} className="share-circle-picker">
        <div id={`${id}-in`} className="share-circle-picker-in"></div>
        <div id={`${id}-axis`} className="share-circle-picker-axis">
          <div id={`${id}-pivot`} className="share-circle-picker-pivot"></div>
        </div>
      </div>
    </Hammer>
  );
}
