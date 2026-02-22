"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Background3D } from "@/components/ui/Background3D";
import { ArrowRight, Download, Terminal } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export function Hero() {
    const [text, setText] = useState("");
    const fullText = "Building intelligent systems that solve real-world problems.";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-24 overflow-hidden">
            <Background3D />

            <div className="z-10 max-w-4xl">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-cyan-400 font-mono mb-4 text-lg"
                >
                    Hi, I'm
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-5xl md:text-7xl font-bold text-slate-100 mb-4 tracking-tight"
                >
                    Ayush Koge.
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl md:text-6xl font-bold text-slate-400 mb-8"
                >
                    AI/ML Engineer.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="h-16 md:h-12 text-slate-400 max-w-xl text-lg font-mono mb-10 flex items-center"
                >
                    <Terminal size={20} className="mr-2 text-cyan-400 shrink-0" />
                    <span>{text}</span>
                    <span className="animate-pulse ml-1 inline-block w-2.5 h-5 bg-cyan-400"></span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link href="#projects">
                        <Button size="lg" icon={<ArrowRight size={18} />}>
                            View Projects
                        </Button>
                    </Link>
                    <a href="/Ayush_resume_.pdf" target="_blank" rel="noreferrer">
                        <Button variant="secondary" size="lg" icon={<Download size={18} />}>
                            Download Resume
                        </Button>
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
            >
                <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-cyan-400 rounded-full animate-[scroll_1.5s_infinite]" />
                </div>
            </motion.div>
        </section>
    );
}
