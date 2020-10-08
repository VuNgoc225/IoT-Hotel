import React, { useState } from 'react';

import './index.scss';

interface ToggleRadialColorPickerData {
  readonly: boolean;
  onChange?: Function;
}

export function ToggleRadialColorPicker(props: ToggleRadialColorPickerData): JSX.Element {
  const [isOn, setIsOn] = useState(props.readonly)  
  function onToggle() {
    // setIsOn(!isOn)
    props.onChange &&
      props.onChange({
        isOn: !isOn,
      });
  }

  return (
    <button
      className={`share-toggle-radial-color-picker`}
      onClick={onToggle}
    >
      <div className={`share-toggle-radial-color-picker-content ${isOn ? '' : ''}` }>
        { isOn 
          ? (<img src="/icons/choose.svg" alt="choose icon" />) : 
          (<img src="/icons/sub.svg" alt="choose icon" />)}
        
      </div>
    </button>
  );
}
