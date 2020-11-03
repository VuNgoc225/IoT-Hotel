import React, { useEffect, useState } from 'react';
import './index.scss';
import { hexToRgbA } from '../../../helpers/color.helper'

export interface ButtonCircleData {
  isActive?: boolean;
  borderColor?: string;
  color?: string;
  activeColor?: string;
  text?: string;
  onChange?: any;
  icon?: string;
  alt?: string;
  isFlash?: boolean;
}

ButtonCircle.defaultProps = {
  isActive: false,
  activeColor: '#FFFFFF',
  alt: 'scenario icon',
  borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
};

export function ButtonCircle(props: ButtonCircleData): JSX.Element {
  const [isActive, setActive] = useState(props.isActive);
  const [backgroundColorMouseDown, setBackgroundColorMouseDown] = useState(hexToRgbA(undefined, 0.5));
  const [iconColor, setIconColor] = useState(props.color);

  const activeStyles = {
    backgroundColor: `${props.activeColor}`,
    mask: `url(${props.icon}) no-repeat center / contain`,
    WebkitMask: `url(${props.icon}) no-repeat center / contain`,
  };

  const styles = {
    backgroundColor: `${iconColor}`,
    mask: `url(${props.icon}) no-repeat center / contain`,
    WebkitMask: `url(${props.icon}) no-repeat center / contain`,
  };

  useEffect(() => {
    setActive(props.isActive);
  }, [props.isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  function onClick() {
    // setActive(!isActive);
    props.onChange &&
      props.onChange({
        // isActive: !isActive,
        // text: props.text,
      });
  }

  function handleOnMouseDown(){
    setBackgroundColorMouseDown(hexToRgbA(props.color, 0.8));
    setIconColor(hexToRgbA(undefined, 0.8));
  }
  function handleOnMouseUp(){
    setBackgroundColorMouseDown(hexToRgbA(undefined, 0.5));
    setIconColor(hexToRgbA(props.color, 0.8));
  }

  return (
    <div className="share-button-circle">
      <div
        className="share-button-circle-icon"
        style={{
          background:
            isActive || !props.borderColor
              ? 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)'
              : props.borderColor,
        }}
      >
        <button
          className={isActive ? 'active' : ''}
          onClick={onClick}
          style={{
            backgroundColor: backgroundColorMouseDown
          }}
          onMouseDown={() => handleOnMouseDown()}
          onMouseUp={() => handleOnMouseUp()}
        >
          <div>
            {isActive && props.activeColor && (
              <div
                className="share-button-circle-svg"
                style={activeStyles}
              ></div>
            )}
            {((isActive && !props.activeColor) ||
              (!isActive && !props.color)) && (
              <img
                className="share-button-circle-svg"
                src={props.icon}
                alt={props.alt}
              />
            )}
            {!isActive && props.color && (
              <div className="share-button-circle-svg" style={styles}></div>
            )}
          </div>
        </button>
      </div>
      {props.text && (
        <div className="share-button-circle-text">
          <p className={isActive ? 'active' : ''}>{props.text}</p>
        </div>
      )}
    </div>
  );
}
