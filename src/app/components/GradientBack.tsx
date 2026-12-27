"use client";

import { useEffect, useState } from "react";

type GradientBackProps = {
    className: string;
};

type PointerPosition = {
    x: number;
    y: number;
};

export default function GradientBack({ className }: GradientBackProps) {
    const [pointerPosition, setPointerPosition] = useState<PointerPosition>({ x: 0, y: 0 });

    useEffect(() => {
        const updatePointerPosition = (event: PointerEvent) => {
            setPointerPosition({ x: event.clientX, y: event.clientY });
        };

        window.addEventListener("pointermove", updatePointerPosition, { passive: true });
        return () => window.removeEventListener("pointermove", updatePointerPosition);
    }, []);

    return (
        <div
            aria-hidden="true"
            style={{
                backgroundImage: `radial-gradient(circle at ${pointerPosition.x}px ${pointerPosition.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
            }}
            className={`z-[-10] s-full inset-0 fixed ${className}`}
        />
    );
}
