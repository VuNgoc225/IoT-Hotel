import React, { useEffect, useState } from 'react';
import { hsltoString } from '../../../helpers/color.helper'

import './index.scss';

interface ToggleRadialColorPickerData {
  readonly: boolean;
  onChange?: Function;
  color?: Hsl;
}

export function ToggleRadialColorPicker(props: ToggleRadialColorPickerData): JSX.Element {
  const [isOn, setIsOn] = useState(props.readonly);
  const [bgColor, setBgColor] = useState(hsltoString(props.color));
  const [bgColorAlpha, setBgColorAlpha] = useState(hsltoString(props.color, 0.5));

  useEffect(() => {
    setIsOn(props.readonly);
    setBgColor(hsltoString(props.color));
    setBgColorAlpha(hsltoString(props.color, 0.5));
  }, [props.color])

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
      style={{backgroundColor: bgColorAlpha}}
      onClick={onToggle}
    >
      <div
        className={`share-toggle-radial-color-picker-content ${isOn ? '' : ''}` }
        style={{backgroundColor: bgColor}}
        >
        { props.readonly
          ? (<img src={process.env.REACT_APP_PUBLIC_URL + "/icons/choose.svg"} alt="choose icon" />) :
          (<img src={process.env.REACT_APP_PUBLIC_URL + "/icons/sub.svg"} alt="choose icon" />)}

      </div>
    </button>
  );
}
