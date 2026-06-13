import React from "react";

export const PulsatingButton = ({
  children,
  className = "",
  pulseColor = "#6366f1",
  duration = "1.5s",
  ...props
}) => {
  return (
    <button
      className={`relative flex items-center justify-center ${className}`}
      style={{
        "--pulse-color": pulseColor,
        "--duration": duration,
      }}
      {...props}
    >
      <span className="relative z-10">{children}</span>

      <span className="absolute inset-0 rounded-lg animate-pulse-effect"></span>
    </button>
  );
};