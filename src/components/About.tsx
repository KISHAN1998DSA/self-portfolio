"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { CheckCircle2 } from "lucide-react";

interface AboutProps {
    data: {
        title: string;
        content: string;
        highlights: string[];
    };
    badgeText: string;
}

export default function About({ data, badgeText }: AboutProps) {
    return (
        <section id="about" className="py-24 px-6 bg-gray-50/50">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <SectionHeader title={data.title} />
                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            {data.content}
                        </p>
                        <div className="space-y-4">
                            {data.highlights.map((item, index) => (
                                <div key={index} className="flex items-center space-x-3 text-gray-700">
                                    <CheckCircle2 className="text-indigo-600 w-5 h-5 flex-shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-square bg-indigo-100 rounded-3xl overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                                alt="Profile"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white p-4 rounded-2xl shadow-2xl hidden md:block">
                            <div className="w-full h-full bg-indigo-50 rounded-lg flex items-center justify-center text-center p-2">
                                <span className="font-bold text-[10px] uppercase tracking-wider text-indigo-600">
                                    {badgeText}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
