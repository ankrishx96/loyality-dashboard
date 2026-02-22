import dayjs from "dayjs";
import { useEffect, useState } from "react";

const PLACEHOLDER = "--";

export const useCountdown = (endDate: string | undefined | null) => {
  const [remaining, setRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isEnded, setIsEnded] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!endDate || !dayjs(endDate).isValid()) {
      setIsReady(false);
      return;
    }
    setIsReady(true);
    const tick = () => {
      const end = dayjs(endDate);
      const now = dayjs();
      if (now.isAfter(end) || now.isSame(end)) {
        setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsEnded(true);
        return;
      }
      const diff = end.diff(now);
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setRemaining({ days: d, hours: h, minutes: m, seconds: s });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    isEnded,
    isReady,
    display: !isReady
      ? { days: PLACEHOLDER, hours: PLACEHOLDER, minutes: PLACEHOLDER, seconds: PLACEHOLDER }
      : isEnded
        ? { days: "00", hours: "00", minutes: "00", seconds: "00" }
        : {
            days: pad(remaining.days),
            hours: pad(remaining.hours),
            minutes: pad(remaining.minutes),
            seconds: pad(remaining.seconds),
          },
  };
};
