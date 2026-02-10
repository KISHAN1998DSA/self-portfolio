"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface AboutProps {
    data: {
        title: string;
        heading: string;
        content: string;
        stats: { label: string; value: string; icon: string }[];
        services: { title: string; description: string; icon: string }[];
    };
}

const IconLoader = ({ name, className }: { name: string; className?: string }) => {
    const Icon = (LucideIcons as any)[name];
    if (!Icon) return null;
    return <Icon className={className} />;
};

export default function About({ data }: AboutProps) {
    return (
        <section id="about" className="py-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center mb-16">
                    <SectionHeader title={data.title} centered />
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] leading-[1.2] mb-8">
                            {data.heading}
                        </h3>

                        <div className="space-y-6 text-[#64748b] text-lg leading-relaxed mb-12 max-w-2xl">
                            {data.content.split('\n\n').map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Stat Cards */}
                        <div className="grid grid-cols-3 gap-4">
                            {data.stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#f0f4ff] p-6 rounded-[1.5rem] flex flex-col items-center text-center group hover:bg-indigo-600 transition-colors duration-300"
                                >
                                    <div className="text-blue-600 group-hover:text-white mb-3 transition-colors">
                                        <IconLoader name={stat.icon} className="w-8 h-8" />
                                    </div>
                                    <div className="font-extrabold text-2xl text-slate-800 group-hover:text-white transition-colors">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-slate-500 group-hover:text-indigo-100 transition-colors">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column Services */}
                    <div className="space-y-6">
                        {data.services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="bg-white p-6 md:p-8 rounded-[1.8rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-50 flex items-center gap-6 group hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] transition-all duration-500"
                            >
                                <div className="w-16 h-16 rounded-[1.2rem] bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform duration-500">
                                    <IconLoader name={service.icon} className="w-8 h-8 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-xl font-bold text-slate-800 mb-1">
                                        {service.title}
                                    </h4>
                                    <p className="text-slate-500 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
