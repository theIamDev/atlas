"use client";

import React from "react";

interface IconProps {
  size?: number;
  color?: string;
}

const WhatsAppOutline: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-7.6 8.38 8.38 0 0 1 3.8.9L21 3.5l-1.1 5.5z" />
    <path d="M16 11.5a3.5 3.5 0 0 0-7 0" />
    <path d="M9 11.5v3a3.5 3.5 0 0 0 7 0v-3" />
  </svg>
);

export default WhatsAppOutline;
