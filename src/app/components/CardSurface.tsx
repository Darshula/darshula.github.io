import type { ReactNode } from "react";
import DynamicBackground from "./DynamicBackground";

type CardSurfaceProps = {
    children: ReactNode;
};

export default function CardSurface({ children }: CardSurfaceProps) {
    return (
        <div className="group relative mb-12 transition-all hover:!opacity-100 group-hover/list:opacity-50">
            <DynamicBackground />
            <div className="relative p-4">{children}</div>
        </div>
    );
}
