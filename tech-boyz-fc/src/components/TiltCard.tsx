"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

export function TiltCard({
                             children,
                             className = "",
                         }: {
    children: ReactNode;
    className?: string;
}) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const spring = { stiffness: 200, damping: 20 };
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), spring);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), spring);

    function onMove(e: MouseEvent<HTMLDivElement>) {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
    }

    function onLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <div style={{ perspective: 900 }}>
            <motion.div
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                whileHover={{ scale: 1.03 }}
                className={className}
            >
                {children}
            </motion.div>
        </div>
    );
}