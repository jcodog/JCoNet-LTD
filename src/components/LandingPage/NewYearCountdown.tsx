"use client";

import { useEffect, useState } from "react";

// London is on GMT on New Year's Day.
const midnight = Date.parse("2027-01-01T00:00:00Z");
const units = ["Days", "Hours", "Minutes", "Seconds"];

export function NewYearCountdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    let timeout: number;
    function tick() {
      const remaining = midnight - Date.now();
      setSeconds(Math.max(0, Math.ceil(remaining / 1000)));
      if (remaining > 0) {
        timeout = window.setTimeout(tick, remaining % 1000 || 1000);
      }
    }
    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  const values = seconds === null ? null : [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  return (
    <div className="new-year">
      <div className="shell countdown">
        <h2 aria-live="polite">
          {seconds === 0 ? <>Happy New Year<span>!</span></> : <>Countdown to <span>2027</span></>}
        </h2>
        {seconds !== 0 && (
          <div role="timer" aria-label="Time until 2027 in London">
            {units.map((unit, index) => (
              <div key={unit}>
                {values ? String(values[index]).padStart(2, "0") : "--"}
                <span>{unit}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
