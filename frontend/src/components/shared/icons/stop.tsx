import React from 'react';
import { uniqueId } from '../../../utils/unique';

export function StopIcon(props: { color?: string }) {
  const id = uniqueId('icon-');
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="20"
        height="20"
        rx="4"
        fill={props?.color ? props?.color : `url(#${id})`}
      />
      <defs>
        <linearGradient
          id={id}
          x1="-10"
          y1="10"
          x2="10"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#71E0FF" />
          <stop offset="1" stopColor="#00BFF5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
