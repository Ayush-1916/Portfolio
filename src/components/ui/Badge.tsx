"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BadgeProps {
    children: ReactNode;
    variant?: "outline" | "filled" | "glow";
    className?: string;
    large?: boolean;
}

export function Badge({ children, variant = "outline", className, large = false }: BadgeProps) {
    const variants = {
        outline: "border border-cyan-400/30 text-cyan-400 bg-cyan-400/5",
        filled: "bg-slate-800 text-slate-300 border border-slate-700",
        glow: "bg-purple-500/10 text-purple-400 border border-purple-500/30 shadow-[0_0_10px_rgba(189,52,254,0.1)]",
    };

    return (
        <motion.span
            whileHover={{ scale: 1.05 }}
            className={cn(
                "rounded-full font-mono font-medium transition-all duration-300 flex items-center gap-2",
                large ? "px-4 py-1.5 text-sm" : "px-3 py-1 text-xs",
                variants[variant],
                className
            )}
        >
            {children}
        </motion.span>
    );
}
