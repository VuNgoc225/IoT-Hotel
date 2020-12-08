import React, { useEffect, useState } from 'react';
import './index.scss';
import { hexToRgbA } from '../../../helpers/color.helper'

export interface ButtonCircleData {
  isActive?: boolean;
  borderColor?: string;
  color?: string;
  backgroundColor?: string;
  textColor?: string;
  activeColor?: string;
  text?: string;
  onChange?: any;
  icon?: string;
  alt?: string;
  isFlash?: boolean;
}

ButtonCircle.defaultProps = {
  color: '#71E0FF',
  backgroundColor: '#FFFFFF',
  textColor: '#333333',
  alt: 'scenario icon',
  borderColor: '#71E0FF',
};

export function ButtonCircle(props: ButtonCircleData): JSX.Element {
  const [mouseDown, setMouseDown] = useState(false);
  const inactive = !props.isActive;
  const defaultProps = {
    color: inactive ? props.color : '#FFFFFF',
    backgroundColor: inactive ? '#FFFFFF' : props.color,
    textColor: inactive ? '#333333' : props.color,
    alt: 'scenario icon',
    borderColor: props.borderColor,
  }

  const [backgroundColorMouseDown, setBackgroundColorMouseDown] = useState(defaultProps.backgroundColor);
  const [iconColor, setIconColor] = useState(defaultProps.color);
  const [textColor, setTextColor] = useState(defaultProps.textColor);

  const styles = {
    backgroundColor: !inactive ? defaultProps.color : defaultProps.backgroundColor,
    mask: `url(${props.icon}) no-repeat center / contain`,
    WebkitMask: `url(${props.icon}) no-repeat center / contain`,
  };

  function onClick() {
    props.onChange && props.onChange();
  }

  function handleOnMouseDown(){
    setMouseDown(true)
    setBackgroundColorMouseDown(defaultProps.color);
    setIconColor(defaultProps.backgroundColor);
    setTextColor(defaultProps.borderColor);
  }

  function handleOnMouseUp(){
    setMouseDown(false)
    setBackgroundColorMouseDown(defaultProps.backgroundColor);
    setIconColor(defaultProps.color);
    setTextColor(defaultProps.textColor);
  }

  return (
    <div className="share-button-circle">
      <div
        className="share-button-circle-icon"
        style={{
          background:iconColor,
        }}
      >
        <button
          onClick={onClick}
          style={{
            backgroundColor: backgroundColorMouseDown
          }}
          onMouseDown={() => handleOnMouseDown()}
          onMouseUp={() => handleOnMouseUp()}
        >
          <div>
            <div
              className="share-button-circle-svg"
              style={styles}
            >
              {(!mouseDown && inactive || mouseDown && !inactive) && <img
                className="share-button-circle-svg"
                src={props.icon}
                alt={props.alt}
             />}
            </div>
          </div>
        </button>
      </div>
      {props.text && (
        <div className="share-button-circle-text">
          <p style={{
            color: textColor
          }}
          >{props.text}</p>
        </div>
      )}
    </div>
  );
}
