import React, { useState } from 'react';

import './index.scss';

export interface ToggleData {
  checkedLabel?: string;
  uncheckedLabel?: string;
  checked: boolean;
  onChange?: any;
  onClick?: any;
}

export function Toggle(props: ToggleData): JSX.Element {
  const [isToggle, setToggle] = useState(props.checked);
  const [label, setLabel] = useState(
    isToggle ? props.checkedLabel || '' : props.uncheckedLabel || ''
  );

  function onToggle() {
    props.onChange &&
      props.onChange({
        checked: !isToggle,
      });
  }

  return (
    <button className="share-toggle" onClick={onToggle}>
      {props?.checkedLabel && props?.uncheckedLabel && (
        <p className="share-toggle-label">{label}</p>
      )}

      <div
        className={`share-toggle-wrap ${props.checked ? 'active' : ''}`}
        data-test="toggle-slider"
      >
        <span
          className={`
          share-toggle-circle
            inline-block rounded-full absolute left-0 top-1/2 w-5 h-5 transform translate-y-1/10 transition-all duration-500 ease-in-out bg-white
            ${props.checked ? 'active' : ''}
            `}
        ></span>
      </div>
    </button>
  );
}
