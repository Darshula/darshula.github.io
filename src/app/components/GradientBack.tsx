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

    const updateGradient = ({ clientX, clientY }: PointerEvent) => {
      background.style.setProperty(
        "--gradient-position",
        `${clientX}px ${clientY}px`,
      );
    };

    window.addEventListener("pointermove", updateGradient, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", updateGradient);
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      style={{
        backgroundImage:
          "radial-gradient(circle at var(--gradient-position, 0px 0px), rgba(29, 78, 216, 0.15), transparent 80%)",
      }}
      className={`fixed inset-0 z-[-10] size-full ${className}`}
    />
  );
}
