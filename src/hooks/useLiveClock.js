import { useEffect, useState } from "react";
import profile from "../data/profile";

// Ticking HH:MM:SS clock in the profile's own timezone (Asia/Kolkata),
// used by the nav status pill and the hero status strip.
export default function useLiveClock() {
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    let fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: profile.tzIana,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    } catch {
      fmt = null;
    }
    const tick = () => setTime(fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
