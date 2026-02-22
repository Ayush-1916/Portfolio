"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    icon?: ReactNode;
}

export function Button({
    children,
    className,
    variant = "primary",
    size = "md",
    icon,
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-cyan-400/10 text-cyan-400 border border-cyan-400/50 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(100,255,218,0.3)]",
        secondary: "bg-purple-500/10 text-purple-400 border border-purple-500/50 hover:bg-purple-500/20 hover:shadow-[0_0_20px_rgba(189,52,254,0.3)]",
        outline: "bg-transparent text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white",
        ghost: "bg-transparent text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/5",
    };

    const sizes = {
        sm: "px-4 py-1.5 text-sm",
        md: "px-6 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg",
    };

    const selectedVariant = variants[variant] || variants.primary;
    const selectedSize = sizes[size] || sizes.md;

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative rounded-md font-mono font-bold transition-all duration-300 flex items-center justify-center gap-2 group",
                selectedVariant,
                selectedSize,
                className
            )}
            {...props}
        >
            {children}
            {icon && (
                <span className="group-hover:translate-x-1 transition-transform duration-300 ml-2 inline-flex items-center">
                    {icon}
                </span>
            )}
        </motion.button>
    );
}
