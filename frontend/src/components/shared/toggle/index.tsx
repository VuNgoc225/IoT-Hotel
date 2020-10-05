import React, { useState } from 'react';

import './index.scss';

export interface ToggleData {
  checkedLabel?: string;
  uncheckedLabel?: string;
  checked: boolean;
  onChange?: any;
}

export function Toggle(props: ToggleData): JSX.Element {
  const [isToggle, setToggle] = useState(props.checked);
  const [label, setLabel] = useState(
    isToggle ? props.checkedLabel || '' : props.uncheckedLabel || ''
  );

  function onToggle() {
    setToggle(!isToggle);
    setLabel(
      !isToggle
        ? (props.checkedLabel as string)
        : (props.uncheckedLabel as string)
    );
    props.onChange &&
      props.onChange({
        checked: !isToggle,
      });
  }

  return (
    <button className="toggle" onClick={onToggle}>
      {props?.checkedLabel && props?.uncheckedLabel && (
        <p className="label">{label}</p>
      )}

      <div
        className="toggle-wrap"
        style={{
          background: isToggle
            ? 'linear-gradient(106.72deg, #71E0FF 9.63%, #00BFF5 105.41%)'
            : '#EFEFEF',
        }}
        data-test="toggle-slider"
      >
        <span
          className={`
            toggle-circle
            inline-block rounded-full absolute left-0 top-1/2 w-5 h-5 transform translate-y-1/10 transition-all duration-500 ease-in-out bg-white`}
          style={{ left: isToggle ? 'calc(100% - 1.25rem)' : '' }}
        ></span>
      </div>
    </button>
  );
}
