"use client";

import { playClick } from "../lib/clicksound";

export default function ClickButton({
  children,
  onClick,
}: any) {
  return (
    <button
      onClick={() => {
        playClick();
        onClick?.();
      }}
    >
      {children}
    </button>
  );
}
