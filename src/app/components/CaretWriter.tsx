"use client";

import { CSSProperties } from "react";
import { TypeAnimation } from "react-type-animation";

type CaretWriterProps = {
    strings: string[];
    delay: number;
    style?: CSSProperties;
};

export default function CaretWriter({ strings, delay, style }: CaretWriterProps) {
    const sequence = strings.flatMap((string) => [string, delay]);

    return (
        <TypeAnimation
            sequence={sequence}
            wrapper="span"
            speed={50}
            style={style}
            repeat={Infinity}
        />
    );
}
