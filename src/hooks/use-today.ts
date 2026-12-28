import { useSyncExternalStore } from "react";
import { getToday } from "@/lib/calendar";

const CHECK_INTERVAL_MS = 60_000;

/**
 * Checks the date every minute, and when the user returns to the page, because
 * browsers slow down or stop timers in the background.
 */
function subscribe(checkForChange: () => void): () => void {
  const timer = setInterval(checkForChange, CHECK_INTERVAL_MS);
  window.addEventListener("focus", checkForChange);
  document.addEventListener("visibilitychange", checkForChange);

  return () => {
    clearInterval(timer);
    window.removeEventListener("focus", checkForChange);
    document.removeEventListener("visibilitychange", checkForChange);
  };
}

/**
 * Returns today's date as "YYYY-MM-DD", and updates it within a minute after
 * midnight. Runs only in the browser.
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, getToday);
}
