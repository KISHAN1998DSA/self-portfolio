"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

interface ExperienceProps {
    data: {
        title: string;
        items: {
            company: string;
            role: string;
            duration: string;
            description: string;
        }[];
    };
}

export default function Experience({ data }: ExperienceProps) {
    return (
        <section id="experience" className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeader title={data.title} />
                <div className="space-y-12">
                    {data.items.map((item, index) => (
                        <motion.div
                            key={item.company + item.role}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 border-l-2 border-gray-100 hover:border-indigo-600 transition-colors"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-indigo-600" />
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{item.role}</h3>
                                    <p className="text-indigo-600 font-medium">{item.company}</p>
                                </div>
                                <span className="text-sm font-semibold text-gray-400 mt-1 md:mt-0 px-3 py-1 bg-gray-50 rounded-full">
                                    {item.duration}
                                </span>
                            </div>
                            <p className="text-gray-600 leading-relaxed mt-4">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
