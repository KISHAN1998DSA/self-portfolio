"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

export default function Hero({ data, name, prefix }: HeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const titleWords = data.title.split(" ");

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden bg-[#020617]">
            {/* Three.js Background Canvas */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0"
            >
                <ThreeHeroBackground />
            </motion.div>

            {/* Background Grain Effect */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-1"></div>

            <motion.div
                style={{ y: y1, opacity }}
                className="relative z-10 max-w-5xl text-center"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 shadow-sm text-indigo-400 font-medium text-xs uppercase tracking-widest mb-10 transition-transform hover:scale-105"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    {prefix} {name}
                </motion.div>

                <div className="overflow-hidden mb-8">
                    <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] flex flex-wrap justify-center gap-x-6 text-white">
                        {titleWords.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ y: "110%", rotate: 5 }}
                                animate={{ y: 0, rotate: 0 }}
                                transition={{
                                    duration: 1,
                                    delay: 0.2 + i * 0.1,
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                className="inline-block origin-bottom-left"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-xl md:text-2xl text-gray-400 mb-14 max-w-3xl mx-auto leading-relaxed font-light"
                >
                    {data.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-8"
                >
                    <a
                        href="#projects"
                        className="group relative px-10 py-5 bg-white text-black rounded-2xl font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            {data.cta}
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.4 }}
                        />
                    </a>

                    <a
                        href="#about"
                        className="text-white/80 font-bold hover:text-white transition-colors flex items-center gap-2 group"
                    >
                        Learn more about me
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <ArrowRight className="w-4 h-4" />
                        </motion.span>
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block z-10"
            >
                <div className="w-7 h-12 border-2 border-white/20 rounded-full flex justify-center p-2 backdrop-blur-sm">
                    <motion.div
                        animate={{
                            y: [0, 16, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="w-1.5 h-2 bg-indigo-500 rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
