"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

// Two fans of curves follow the sweep and diagonal cuts of the JCN mark.
const curves = Array.from({ length: 52 }, (_, i) => {
  const t = i / 51;
  return (
    <path key={i} d={`M-40 ${495 - 130*t} C370 ${270 + t*530} 605 ${780 - t*340} 925 ${390 + t*110} S1280 ${65 - 190*t} 1550 ${30 + t*395}`} />
  );
});

export function Signal() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <svg className="signal" data-paused={paused} viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="sweep">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".34" stopColor="currentColor" stopOpacity=".1" />
            <stop offset=".65" stopColor="currentColor" stopOpacity=".78" />
            <stop offset=".8" stopColor="currentColor" stopOpacity=".25" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".96" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#sweep)" strokeWidth=".85">
          <g className="wave">{curves}</g>
          <g transform="translate(0 112) scale(1 .86)" opacity=".48"><g className="echo">{curves}</g></g>
        </g>
      </svg>
      <div className="motion-control">
        <Button size="icon" variant="ghost" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play background animation" : "Pause background animation"}>
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </Button>
      </div>
    </>
  );
}
