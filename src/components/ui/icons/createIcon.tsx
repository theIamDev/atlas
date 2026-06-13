import React from "react";

const CreateIcon = ({ size = 20 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="white" // White inside
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Circle (Head) */}
      <circle
        cx="12"
        cy="8"
        r="4"
        stroke="black"
        strokeWidth="2"
        fill="white"
      />

      {/* Body Outline */}
      <path
        d="M6 20C6 17 8 14 12 14C16 14 18 17 18 20"
        stroke="black"
        strokeWidth="2"
        fill="white"
      />

      {/* Plus Sign */}
      <path
        d="M19 10V14M17 12H21"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default CreateIcon;
