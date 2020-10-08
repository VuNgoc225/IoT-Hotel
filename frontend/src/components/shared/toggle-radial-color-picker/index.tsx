import React from 'react';

import './index.scss';

export function ToggleRadialColorPicker(props: any): JSX.Element {
  return (
    <button
      className={`share-toggle-radial-color-picker ${
        props.readonly ? 'readonly' : ''
      }`}
    >
      <div className="share-toggle-radial-color-picker-content">
        <img src="/icons/choose.svg" alt="choose icon" />
      </div>
    </button>
  );
}
