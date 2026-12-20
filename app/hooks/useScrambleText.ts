import { useEffect, useState } from "react";

export function useScrambleText(text: string, delay = 0) {
  const [display, setDisplay] = useState(text);
  const [trigger, setTrigger] = useState(0);

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    const timeout: ReturnType<typeof setTimeout> = setTimeout(() => {
      let iteration = 0;

      interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char: string, index: number) => {
              if (char === " ") return " ";
              if (index < iteration) return char;

              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join(""),
        );

        iteration += 0.5;

        if (iteration >= text.length) {
          if (interval) clearInterval(interval);
          setDisplay(text);
        }
      }, 35);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, trigger]);

  return {
    display,
    restart: () => setTrigger((previous) => previous + 1),
  };
}
