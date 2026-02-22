"use client";

import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-navy-light py-8 text-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">

                <div className="flex items-center gap-6">
                    <a href="https://github.com/Ayush-1916" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors hover:-translate-y-1 transform duration-300">
                        <Github size={20} />
                    </a>
                    <a href="https://linkedin.com/in/ayushkoge/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors hover:-translate-y-1 transform duration-300">
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:wrk.withayush@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors hover:-translate-y-1 transform duration-300">
                        <Mail size={20} />
                    </a>
                </div>

                <p className="text-slate-500 font-mono text-xs">
                    Designed & Built by Ayush Koge
                </p>

                <p className="text-slate-600 text-[10px] mt-2 max-w-xs mx-auto italic">
                    "The best way to predict the future is to invent it."
                </p>
            </div>
        </footer>
    );
}
