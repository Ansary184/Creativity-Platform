import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Minimal geometric brand emblem for «منصة الإبداع»:
 * Combines two harmonious forms — a stylized Nile river wave and an upward creative nib/spark.
 * Designed to stay razor-sharp even at 32px.
 */
export const Logo: React.FC<LogoProps> = ({ size = 34, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="11"
        fill="var(--color-primary)"
      />
      {/* Stylized creative diamond/nib rising above the Nile */}
      <path
        d="M20 8.5L26.5 18.2L20 24.5L13.5 18.2L20 8.5Z"
        fill="var(--color-accent)"
      />
      <circle cx="20" cy="17.5" r="2.1" fill="var(--color-primary)" />
      {/* Smooth Nile wave arc */}
      <path
        d="M9.5 27.2C12.8 24.4 16.4 24.4 20 27.2C23.6 30 27.2 30 30.5 27.2"
        stroke="var(--text-on-primary)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
