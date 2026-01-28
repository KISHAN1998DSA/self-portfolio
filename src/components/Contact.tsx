"use client";

import { motion } from "framer-motion";
import { Mail, Send, Github, Linkedin, Twitter, MapPin, ExternalLink } from "lucide-react";
import { Social } from "@/lib/types";

interface ContactProps {
    data: {
        title: string;
        message: string;
        email: string;
    };
    social: Social[];
    copyright: string;
    motto: string;
}

const iconMap: { [key: string]: any } = {
    Github: Github,
    Linkedin: Linkedin,
    Twitter: Twitter,
};

export default function Contact({ data, social, copyright, motto }: ContactProps) {
    return (
        <section id="contact" className="relative py-24 px-6 bg-slate-950 text-white rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/30 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/30 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Column: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            {data.title}
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg">
                            {data.message}
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-center group">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-white group-hover:text-black transition-all duration-300">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Email Me</p>
                                    <a href={`mailto:${data.email}`} className="text-lg font-semibold hover:text-indigo-400 transition-colors">
                                        {data.email}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-center group">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-white group-hover:text-black transition-all duration-300">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Location</p>
                                    <p className="text-lg font-semibold">Available Worldwide (Remote)</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            {social.map((s) => {
                                const Icon = iconMap[s.icon] || ExternalLink;
                                return (
                                    <a
                                        key={s.platform}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 group"
                                        title={s.platform}
                                    >
                                        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2rem] backdrop-blur-sm"
                    >
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Subject</label>
                                <input
                                    type="text"
                                    placeholder="Project Inquiry"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell me about your project..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
                                />
                            </div>
                            <button className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-indigo-50 transition-colors group">
                                <span>Send Message</span>
                                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Footer Footer */}
                <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} {copyright}
                    </p>
                    <div className="flex space-x-6">
                        <span className="text-gray-500 text-sm italic">{motto}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
