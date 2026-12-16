"use client";

import Confetti from "react-confetti-boom";

export default function PassBackground() {
  return (
    <div className="absolute inset-0 z-0">
      <Confetti mode="fall" particleCount={50} fadeOutHeight={1} />
    </div>
  );
}
