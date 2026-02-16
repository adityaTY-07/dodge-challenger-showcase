"use client";

import { motion } from "framer-motion";
import { CarContent } from "@/types";

interface PerformanceSectionProps {
    data: CarContent["performance"];
    themeColor: string;
}

export default function PerformanceSection({ data, themeColor }: PerformanceSectionProps) {
    return (
        <section className="relative bg-dodge-black py-32 overflow-hidden border-t border-white/5">
            {/* Background Text Decoration */}
            <div className="absolute top-0 left-0 w-full overflow-hidden opacity-[0.03] select-none pointer-events-none">
                <h3 className="font-russo text-[20vw] text-white whitespace-nowrap leading-none">
                    SUPERCHARGED
                </h3>
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <h3 className="font-russo text-3xl mb-2 uppercase" style={{ color: themeColor }}>The Heart of the Beast</h3>
                    <h2 className="font-russo text-5xl md:text-7xl text-white mb-8 uppercase leading-tight">
                        {data.engineName}
                    </h2>
                    <p className="font-saira text-gray-400 text-lg leading-relaxed max-w-md">
                        {data.engineDescription}
                    </p>

                    <button
                        className="mt-8 px-8 py-3 bg-white text-black font-russo uppercase skew-x-[-12deg] hover:text-white transition-colors duration-300"
                        style={{
                            // Simple hover effect hack: we can't easily do hover colors with inline styles for dynamic values
                            // without CSS variables or styled-components.
                            // Leaving as white->black, but normally would use CSS vars.
                        }}
                    >
                        <span className="skew-x-[12deg] inline-block">Explore Engine</span>
                    </button>
                </motion.div>

                <div className="flex-1 w-full flex justify-center">
                    {/* Visual placeholder for engine or stylized graphic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full max-w-lg aspect-square border border-white/10 rounded-full flex items-center justify-center relative"
                    >
                        <div
                            className="absolute inset-0 border rounded-full animate-[spin_10s_linear_infinite]"
                            style={{ borderColor: `${themeColor}33` }} // 20% opacity hex
                        />
                        <div className="absolute inset-4 border border-white/5 rounded-full" />
                        <div className="text-center">
                            <span className="font-russo text-8xl text-white/5">{data.visualLabel}</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
