import React from 'react';
import { uniqueId } from '../../../utils/unique';

export function EmergencyIcon(props: { color?: string }) {
  const id = uniqueId('icon-');
  return (
    <svg
      width="32"
      height="28"
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.5494 2.03405C17.8686 -0.678017 14.1314 -0.678017 12.4506 2.03405L0.71013 20.9788C-1.15538 23.989 0.87227 28 4.25951 28H27.7405C31.1277 28 33.1554 23.989 31.2899 20.9788L19.5494 2.03405ZM18 8.99999C18 10.1046 17.1046 11 16 11C14.8954 11 14 10.1046 14 8.99999C14 7.89541 14.8954 6.99999 16 6.99999C17.1046 6.99999 18 7.89541 18 8.99999ZM14 15C14 13.8954 14.8954 13 16 13C17.1046 13 18 13.8954 18 15V22C18 23.1045 17.1046 24 16 24C14.8954 24 14 23.1046 14 22V15Z"
        fill={props?.color ? props?.color : `url(#${id})`}
      />
      <defs>
        <linearGradient
          id={id}
          x1="-16"
          y1="14"
          x2="11.7522"
          y2="45.7168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFE28A" />
          <stop offset="1" stopColor="#FFC518" />
        </linearGradient>
      </defs>
    </svg>
  );
}
