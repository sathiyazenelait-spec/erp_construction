"use client";
import { useEffect, useState } from "react";

/**
 * Returns a time-of-day greeting based on local time:
 * - 06:00 - 11:59 -> Good Morning
 * - 12:00 - 15:30 -> Good Afternoon
 * - 15:31 - 19:00 -> Good Evening
 * - 19:01 - 05:59 -> Night Work
 */
export function getTimeGreeting(date: Date = new Date()): string {
  const mins = date.getHours() * 60 + date.getMinutes();
  if (mins >= 360 && mins < 720) return "Good Morning";
  if (mins >= 720 && mins <= 930) return "Good Afternoon";
  if (mins > 930 && mins < 1140) return "Good Evening";
  return "Night Work";
}

/**
 * Client hook that returns the current time-based greeting and keeps it in sync.
 */
export function useTimeGreeting(): string {
  const [greeting, setGreeting] = useState<string>(() => getTimeGreeting());

  useEffect(() => {
    setGreeting(getTimeGreeting());
    const timer = setInterval(() => {
      setGreeting(getTimeGreeting());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return greeting;
}
