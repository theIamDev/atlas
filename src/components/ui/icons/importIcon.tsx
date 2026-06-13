import React from "react";

const ImportIcon = ({ size = 20 }) => {
  return (
    <svg
      fill="white" // White inside
      height={size}
      width={size}
      stroke="black" // Black border
      strokeWidth={1.5}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <rect
        x="4"
        y="16"
        width="16"
        height="4"
        stroke="black"
        strokeWidth="2"
        fill="white"
      />
      <path
        d="M12 4V14M8 10L12 14L16 10"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        fill="white"
      />
    </svg>
  );
};

export default ImportIcon;
