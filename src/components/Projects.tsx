"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { ExternalLink } from "lucide-react";

interface ProjectsProps {
    data: {
        title: string;
        items: {
            title: string;
            description: string;
            technologies: string[];
            link: string;
            image: string;
        }[];
    };
    linkText: string;
}

export default function Projects({ data, linkText }: ProjectsProps) {
    return (
        <section id="projects" className="py-24 px-6 bg-gray-50/50">
            <div className="max-w-7xl mx-auto">
                <SectionHeader title={data.title} />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {data.items.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                </div>
                                <div className="p-8">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 3).map((tech) => (
                                            <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {project.description}
                                    </p>
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors"
                                    >
                                        {linkText} <ExternalLink className="ml-2 w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
