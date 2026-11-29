import { useEffect, useState } from "react";

import { weddingData } from "@/data/wedding-data";

type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
};

export function getCountdownValue(now: number): CountdownValue {
  const difference = new Date(weddingData.wedding.isoDate).getTime() - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }

  const totalSeconds = Math.floor(difference / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    finished: false,
  };
}

const countdownUnits = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

export function WeddingCountdown() {
  const [countdown, setCountdown] = useState<CountdownValue | null>(null);

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdownValue(Date.now()));
    updateCountdown();
    if (getCountdownValue(Date.now()).finished) return;

    const intervalId = window.setInterval(() => {
      const nextCountdown = getCountdownValue(Date.now());
      setCountdown(nextCountdown);
      if (nextCountdown.finished) window.clearInterval(intervalId);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  if (countdown?.finished) {
    return (
      <p className="wedding-day-message">
        The wedding day is here. With love, the Malchalam family.
      </p>
    );
  }

  return (
    <div aria-label="Time remaining until the wedding" className="countdown-grid">
      {countdownUnits.map(({ key, label }) => (
        <div className="countdown-unit" key={key}>
          <span className="countdown-value" aria-live="off">
            {String(countdown?.[key] ?? 0).padStart(2, "0")}
          </span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
