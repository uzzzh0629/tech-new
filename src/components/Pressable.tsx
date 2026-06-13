"use client";

import { useState } from "react";

interface PressableProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Pressable({ children, active = false, onClick, className = "" }: PressableProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setPressed(false);
        setHovered(false);
      }}
      className={`select-none cursor-pointer transition-all duration-200 outline-none ${className}`}
      style={{
        transform: active
          ? "scale(1)"
          : pressed
          ? "scale(0.93)"
          : hovered
          ? "scale(1.06)"
          : "scale(1)",
        boxShadow: active
          ? "0 4px 12px rgba(0,0,0,0.12)"
          : pressed
          ? "0 1px 3px rgba(0,0,0,0.06)"
          : hovered
          ? "0 6px 20px rgba(0,0,0,0.08)"
          : "0 1px 2px rgba(0,0,0,0.04)",
      }}
    >
      {children}
    </button>
  );
}