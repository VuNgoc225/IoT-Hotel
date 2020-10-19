import React, { useEffect, useState } from 'react';
import './index.scss';

export interface ButtonCircleData {
  isActive?: boolean;
  borderColor?: string;
  color?: string;
  activeColor?: string;
  text?: string;
  onChange?: any;
  url?: string;
  alt?: string;
  isFlash?: boolean;
}

ButtonCircle.defaultProps = {
  isActive: false,
  activeColor: '#FFFFFF',
  alt: 'scenario icon',
  borderColor: 'linear-gradient(135deg, #22C9F8 0%, #97E8FF 100%)',
  isFlash: false,
};

export function ButtonCircle(props: ButtonCircleData): JSX.Element {
  const [isActive, setActive] = useState(props.isActive);
  const activeStyles = {
    backgroundColor: `${props.activeColor}`,
    mask: `url(${props.url}) no-repeat center / contain`,
    WebkitMask: `url(${props.url}) no-repeat center / contain`,
  };

  const styles = {
    backgroundColor: `${props.color}`,
    mask: `url(${props.url}) no-repeat center / contain`,
    WebkitMask: `url(${props.url}) no-repeat center / contain`,
  };

  useEffect(() => {
    setActive(props.isActive);  
  }, [props.isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  function onClick() {
    if (!props.isFlash) {
      setActive(!isActive);
    }
    props.onChange &&
      props.onChange({
        isActive: !isActive,
        text: props.text,
      });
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
          className={`${isActive && 'active'} ${props.isFlash && 'isFlash'}`}
          onClick={onClick}
          style={{
            background:
              isActive
                ? props.borderColor
                : '',
          }}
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
                src={props.url}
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
