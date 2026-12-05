"use client";
import { useEffect, useState } from "react";
import { getTimeGreeting } from "@/lib/greeting";

export function TimeGreeting() {
  const [greeting, setGreeting] = useState<string>("");

  useEffect(() => {
    setGreeting(getTimeGreeting());
    const timer = setInterval(() => {
      setGreeting(getTimeGreeting());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{greeting || "Welcome"}</span>;
}
