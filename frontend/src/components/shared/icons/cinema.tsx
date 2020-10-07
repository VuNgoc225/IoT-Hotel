import React from 'react';
import { uniqueId } from '../../../utils/unique';

export function CinemaIcon(props: { color?: string }) {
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
        d="M12.3849 6.23513C12.3849 9.68188 9.61566 12.4703 6.19262 12.4703C2.76959 12.4703 -0.0380729 9.68188 0.000390545 6.23513C0.000390545 2.78839 2.76959 0 6.19262 0C9.61566 0 12.3849 2.78839 12.3849 6.23513ZM8.73106 6.23513C8.73106 4.84094 7.61569 3.67912 6.19262 3.67912C4.76956 3.67912 3.61573 4.80221 3.65419 6.23513C3.65419 7.62933 4.80802 8.79115 6.19262 8.79115C7.57722 8.79115 8.73106 7.66805 8.73106 6.23513Z"
        fill={props?.color ? props?.color : `url(#${id}-0)`}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.3849 6.23513C12.3849 9.68188 15.154 12.4703 18.5771 12.4703C22.0001 12.4703 24.7693 9.68188 24.7693 6.23513C24.7693 2.78839 22.0001 0 18.5771 0C15.154 0 12.3849 2.78839 12.3849 6.23513ZM21.1155 6.23513C21.1155 4.84094 20.0001 3.67912 18.5771 3.67912C17.154 3.67912 16.0387 4.80221 16.0387 6.23513C16.0387 7.62933 17.1925 8.79115 18.5771 8.79115C19.9617 8.79115 21.1155 7.66805 21.1155 6.23513Z"
        fill={props?.color ? props?.color : `url(#${id}-1)`}
      />
      <path
        d="M30 13.9806C30.6539 13.5934 31.4615 13.8257 31.8077 14.4454C31.9615 14.639 32 14.8714 32 15.1037L31.9615 20.2158V25.4053C31.9615 26.1411 31.3846 26.722 30.6539 26.722C30.3846 26.722 30.1154 26.6445 29.9231 26.4896L25.6154 23.9723C25.5962 23.9723 25.5866 23.9627 25.577 23.953C25.5674 23.9433 25.5578 23.9336 25.5385 23.9336L24.5001 23.314V17.195L25.6154 16.5367L30 13.9806Z"
        fill={props?.color ? props?.color : `url(#${id}-2)`}
      />
      <path
        d="M21.8847 12.8188C20.8847 13.3223 19.7694 13.6321 18.5771 13.6321C17.1156 13.6321 15.731 13.2061 14.5771 12.4315H10.1926C9.03874 13.2061 7.65414 13.6321 6.19262 13.6321C5.00033 13.6321 3.88496 13.361 2.88497 12.8188C2.00037 13.3223 1.38499 14.3292 1.38499 15.4136V24.8631C1.38499 26.6058 2.80806 28 4.50034 28H20.3078C22.0386 28 23.4232 26.5671 23.4232 24.8631V15.4136C23.3847 14.3292 22.7693 13.3223 21.8847 12.8188Z"
        fill={props?.color ? props?.color : `url(#${id}-3)`}
      />
      <defs>
        <linearGradient
          id={`${id}-0`}
          x1="-16"
          y1="14"
          x2="11.7522"
          y2="45.7168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFCBE2" />
          <stop offset="1" stopColor="#FF87BC" />
        </linearGradient>
        <linearGradient
          id={`${id}-1`}
          x1="-16"
          y1="14"
          x2="11.7522"
          y2="45.7168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFCBE2" />
          <stop offset="1" stopColor="#FF87BC" />
        </linearGradient>
        <linearGradient
          id={`${id}-2`}
          x1="-16"
          y1="14"
          x2="11.7522"
          y2="45.7168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFCBE2" />
          <stop offset="1" stopColor="#FF87BC" />
        </linearGradient>
        <linearGradient
          id={`${id}-3`}
          x1="-16"
          y1="14"
          x2="11.7522"
          y2="45.7168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFCBE2" />
          <stop offset="1" stopColor="#FF87BC" />
        </linearGradient>
      </defs>
    </svg>
  );
}
