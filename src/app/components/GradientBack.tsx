"use client";

import { useEffect, useRef } from "react";

type GradientBackProps = {
  className: string;
};

export default function GradientBack({ className }: GradientBackProps) {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) {
      return;
    }

    let pointerX = 0;
    let pointerY = 0;
    let animationFrame: number | null = null;

    const scheduleGradientUpdate = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (animationFrame !== null) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        background.style.setProperty("--gradient-x", `${pointerX}px`);
        background.style.setProperty("--gradient-y", `${pointerY}px`);
      });
    };

    window.addEventListener("pointermove", scheduleGradientUpdate, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", scheduleGradientUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      style={{
        backgroundImage:
          "radial-gradient(circle at var(--gradient-x, 0px) var(--gradient-y, 0px), rgba(29, 78, 216, 0.15), transparent 80%)",
      }}
      className={`fixed inset-0 z-[-10] size-full ${className}`}
    />
  );
}
