"use client";

import { useEffect, useState } from "react";

interface Props {
  duration: number;
  onTimeUp: () => void;
}

export default function Timer({ duration, onTimeUp }: Props) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time === 0) {
      onTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTime(time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time]);

  const minutes = Math.floor(time / 60).toString().padStart(2, "0");
  const seconds = (time % 60).toString().padStart(2, "0");

  return (
    <div className="text-lg font-semibold mb-4">
      ⏱ Time Left: {minutes}:{seconds}
    </div>
  );
}