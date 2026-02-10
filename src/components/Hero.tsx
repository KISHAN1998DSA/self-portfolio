"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Github, Linkedin, Twitter, Instagram, Mail, Send } from "lucide-react";
import { useRef } from "react";
import ThreeHeroBackground from "./ThreeHeroBackground";

interface HeroProps {
    data: {
        title: string;
        subtitle: string;
        cta: string;
    };
    name: string;
    prefix: string;
}

const KLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
        </defs>
        <path
            d="M30 20 L30 80 M40 25 L40 75"
            stroke="url(#logo-gradient)"
            strokeWidth="3"
            strokeLinejoin="round"
        />
        <path
            d="M35 50 L75 15 L85 22 L45 55"
            stroke="url(#logo-gradient)"
            strokeWidth="3"
            strokeLinejoin="round"
        />
        <path
            d="M35 50 L75 85 L85 78 L45 45"
            stroke="url(#logo-gradient)"
            strokeWidth="3"
            strokeLinejoin="round"
        />
    </svg>
);

export default function Hero({ data, name, prefix }: HeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center px-6 md:px-24 overflow-hidden bg-[#050506]">
            {/* Background Animation */}
            <div className="absolute inset-0 z-0 opacity-40">
                <ThreeHeroBackground />
            </div>

            {/* Social Icons Sidebar */}
            <div className="absolute right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-10 text-white/30 hidden lg:flex">
                <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Linkedin size={26} /></a>
                <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Twitter size={26} /></a>
                <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Instagram size={26} /></a>
                <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Mail size={26} /></a>
                <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Github size={26} /></a>
            </div>

            <motion.div
                style={{ y: y1, opacity }}
                className="relative z-10 w-full max-w-7xl pt-20"
            >
                {/* Large Background Logo */}
                <div className="absolute left-1/2 md:left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[600px] md:h-[900px] opacity-10 pointer-events-none">
                    <KLogo className="w-full h-full" />
                </div>

                <div className="relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-7xl md:text-9xl font-black text-white mb-6 tracking-tighter"
                    >
                        {name}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-2xl md:text-3xl text-gray-400 italic font-serif tracking-wider"
                    >
                        FULL Stack Developer
                    </motion.p>

                    {/* MERN Stack Visual Section */}
                    <div className="mt-12">
                        <motion.h3
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-cyan-500 font-bold tracking-[0.2em] text-sm mb-6 uppercase"
                        >
                            Mern Stack
                        </motion.h3>

                        <div className="flex gap-8 md:gap-14">
                            {[
                                {
                                    name: "MongoDB",
                                    label: "M",
                                    color: "#47A248",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor">
                                            <path d="M12 22s-7-4.15-7-9c0-4.85 7-11 7-11s7 6.15 7 11c0 4.85-7 9-7 9z" />
                                            <path d="M12 2v20" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
                                        </svg>
                                    )
                                },
                                {
                                    name: "Express.JS",
                                    label: "E",
                                    color: "#ffffff",
                                    icon: (
                                        <div className="text-4xl font-light tracking-tighter opacity-80">ex</div>
                                    )
                                },
                                {
                                    name: "React.JS",
                                    label: "R",
                                    color: "#61DAFB",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="2" fill="currentColor" />
                                            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
                                            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                                            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                                        </svg>
                                    )
                                },
                                {
                                    name: "Node.JS",
                                    label: "N",
                                    color: "#8cc84b",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" />
                                            <path d="M9 10v4M9 14s0 1 1.5 1 1.5-1 1.5-1v-4" strokeLinecap="round" />
                                            <path d="M15 11c0-1-1-1-1.5-1S12 10.5 12 11s.5 1 1.5 1 1.5 1 1.5 1.5-1 1.5-1.5 1.5S12 14.5 12 14" strokeLinecap="round" />
                                        </svg>
                                    )
                                }
                            ].map((tech, i) => (
                                <motion.div
                                    key={tech.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                                    className="relative flex flex-col items-center gap-3 group"
                                >
                                    {/* Tooltip */}
                                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none scale-90 group-hover:scale-100 z-30">
                                        <div
                                            style={{ backgroundColor: tech.color }}
                                            className="px-4 py-1.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative"
                                        >
                                            <span className="text-black text-[11px] font-bold whitespace-nowrap">
                                                {tech.name}
                                            </span>
                                            {/* Tooltip Arrow */}
                                            <div
                                                style={{ borderTopColor: tech.color }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px]"
                                            ></div>
                                        </div>
                                    </div>

                                    <div style={{ color: tech.color }} className="transition-all duration-300 group-hover:scale-125 group-hover:filter group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                        {tech.icon}
                                    </div>
                                    <span style={{ color: tech.color }} className="text-2xl font-black transition-colors">{tech.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="mt-16"
                >
                    <a
                        href="#about"
                        className="group relative inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-blue-800 to-cyan-600 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-900/40"
                    >
                        About Me
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </a>
                </motion.div>
            </motion.div>

            {/* Bottom Latest Works Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
            >
                <a
                    href="#projects"
                    className="px-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 rounded-xl font-bold backdrop-blur-xl transition-all shadow-xl"
                >
                    Latest Works
                </a>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-0.5 h-10 bg-gradient-to-b from-blue-500 to-transparent"
                />
            </motion.div>
        </section>
    );
}
