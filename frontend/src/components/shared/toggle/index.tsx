import React, { useState } from 'react';

interface Toggle {
  checkedLabel?: string;
  uncheckedLabel?: string;
  checked: boolean;
}

export function Toggle(props: Toggle) {
  const [isToggle, setToggle] = useState(props.checked);
  const [label, setLabel] = useState(
    isToggle ? props.checkedLabel || '' : props.uncheckedLabel || ''
  );

  function onChange() {
    setToggle(!isToggle);
    setLabel(
      !isToggle
        ? (props.checkedLabel as string)
        : (props.uncheckedLabel as string)
    );
  }

  return (
    <button
      className="flex items-center border-0 focus:outline-none"
      onClick={onChange}
    >
      {props?.checkedLabel && props?.uncheckedLabel && (
        <p className="mr-3 mb-0 text-sm">{label}</p>
      )}

      <div
        className="w-12 h-6 relative rounded-full inline-block transition-all duration-200 ease-in-out"
        style={{
          background: isToggle
            ? 'linear-gradient(106.72deg, #71E0FF 9.63%, #00BFF5 105.41%)'
            : '#EFEFEF',
        }}
        data-test="toggle-slider"
      >
        <span
          className={`
            inline-block rounded-full absolute left-0 top-1/2 w-5 h-5 transform translate-y-1/10 transition-all duration-500 ease-in-out bg-white`}
          style={{ left: isToggle ? 'calc(100% - 1.25rem)' : '' }}
        ></span>
      </div>
    </button>
  );
}
