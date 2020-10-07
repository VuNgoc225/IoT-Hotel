import React, { useEffect, useState } from 'react';
import { createUseStyles } from 'react-jss';
import './index.scss';

export interface ButtonCircleData {
  isActive: boolean;
  icon: any;
  borderColor?: string;
  color?: string;
  activeColor?: string;
  text?: string;
  onChange?: any;
}

const getColor = (color) => {
  return color ? ({ fill: color } as any) : {};
};

const useStyles = (props) =>
  createUseStyles({
    svg: {
      '& svg': {
        '& path': { ...getColor(props?.color) },
        '& g': { ...getColor(props?.color) },
      },
    },
    activeSvg: {
      '& svg': {
        '& path': { ...getColor(props?.activeColor) },
        '& g': {
          fill: { ...getColor(props?.activeColor) },
        },
      },
    },
  })();

export function ButtonCircle(props: ButtonCircleData): JSX.Element {
  const [isActive, setActive] = useState(props.isActive);
  const classes = useStyles(props);

  useEffect(() => {
    setActive(props.isActive);
  }, [props.isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  function onClick() {
    setActive(!isActive);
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
        <button className={isActive ? 'active' : ''} onClick={onClick}>
          <div className={!isActive ? classes.svg : classes.activeSvg}>
            {props.icon}
          </div>
        </button>
      </div>
      <div className="share-button-circle-text">
        <p className={isActive ? 'active' : ''}>{props.text}</p>
      </div>
    </div>
  );
}
