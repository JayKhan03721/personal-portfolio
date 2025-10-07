import React from "react";

export const CircularProgress = ({
  size = 140,
  strokeWidth = 12,
  percentage = 90,
  gradientStart = "#A445B2", // purple
  gradientEnd = "#D41872",   // pink
  label = "",
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ transform: "rotate(-90deg)" }}
      >
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientStart} />
            <stop offset="100%" stopColor={gradientEnd} />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2c2c2c"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 1s ease",
          }}
        />

        {/* Centered percentage text */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="24px"
          fontWeight="700"
          fill="#fff"
          transform="rotate(90, 70, 70)" // re-rotate text to normal orientation
        >
          {percentage}%
        </text>
      </svg>

      {/* Label below */}
      {label && (
        <h5 style={{ marginTop: "15px", color: "#fff", fontWeight: "600" }}>
          {label}
        </h5>
      )}
    </div>
  );
};
