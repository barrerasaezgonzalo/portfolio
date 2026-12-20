"use client";
import { ScrambleTextProps } from "@/app/types";
import { useScrambleText } from "../../hooks/useScrambleText";

export default function ScrambleText({ text, delay = 0 }: ScrambleTextProps) {
  const { display, restart } = useScrambleText(text, delay);

  return (
    <span onMouseEnter={restart} className="cursor-pointer">
      {display}
    </span>
  );
}
