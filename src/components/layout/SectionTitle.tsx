"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
    title: string;
    subtitle?: string;
    className?: string;
    number?: string;
}

export function SectionTitle({ title, subtitle, className, number }: SectionTitleProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={cn("mb-12 flex items-center gap-4", className)}
        >
            <div className="flex flex-col">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-100 flex items-center gap-3">
                    {number && <span className="text-cyan-400 font-mono text-2xl md:text-3xl">0{number}.</span>}
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-slate-400 mt-2 max-w-2xl font-light text-lg">
                        {subtitle}
                    </p>
                )}
            </div>
            <div className="hidden md:block h-[1px] bg-slate-700 w-[200px] mt-4 opacity-50 relative overflow-hidden">
                <motion.div
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "100%" }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"
                />
            </div>
        </motion.div>
    );
}
