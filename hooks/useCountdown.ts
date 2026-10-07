import { useCallback, useEffect, useState } from "react";

/**
 * Counts down from `initialSeconds` using a target timestamp, so the value
 * stays accurate even if the app is backgrounded or a tick is delayed.
 */
export function useCountdown(initialSeconds: number) {
  const [endsAt, setEndsAt] = useState(
    () => Date.now() + initialSeconds * 1000,
  );
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const tick = () =>
      setSecondsLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));

    tick();
    const interval = setInterval(() => {
      tick();
      if (Date.now() >= endsAt) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [endsAt]);

  const reset = useCallback(
    () => setEndsAt(Date.now() + initialSeconds * 1000),
    [initialSeconds],
  );

  return { secondsLeft, reset };
}
