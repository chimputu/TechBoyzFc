"use client";
import { motion } from "framer-motion";

const offsets = {
    left: { x: -80, y: 0 },
    right: { x: 80, y: 0 },
    up: { x: 0, y: 80 },
    down: { x: 0, y: -80 },
};

export function Reveal({
                           from = "up",
                           delay = 0,
                           className = "",
                           children,
                       }: {
    from?: keyof typeof offsets;
    delay?: number;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...offsets[from] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}