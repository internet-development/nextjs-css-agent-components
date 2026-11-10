import * as React from 'react';

// Calls `f` immediately, then at most once per `ms`. If calls arrive while throttled, the latest one runs when the window ends.
export function useDebouncedCallback<T>(ms: number, f: (...args: T[]) => void, deps: any[]): (...args: T[]) => void {
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = React.useRef<{ args: T } | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      pendingRef.current = null;
    };
  }, []);

  return React.useCallback(
    (args) => {
      if (timeoutRef.current) {
        pendingRef.current = { args };
        return;
      }

      f(args);

      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;

        // If more events came in while throttled, send the latest one now
        if (pendingRef.current) {
          const pending = pendingRef.current;
          pendingRef.current = null;
          f(pending.args);
        }
      }, ms);
    },
    [...deps, ms]
  );
}
