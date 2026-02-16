"use client";

import { MotionValue, useTransform, motion } from "framer-motion";
import { CarContent } from "@/types";

interface CarHUDProps {
    scrollYProgress: MotionValue<number>;
    car: CarContent;
    themeColor: string;
}

export default function CarHUD({ scrollYProgress, car, themeColor }: CarHUDProps) {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // Phase 2: Stance (33% - 66%)
    const stanceOpacity = useTransform(scrollYProgress, [0.3, 0.35, 0.6, 0.65], [0, 1, 1, 0]);
    const stanceX = useTransform(scrollYProgress, [0.3, 0.35], [-50, 0]);

    // Phase 3: Power (66% - 100%)
    const powerOpacity = useTransform(scrollYProgress, [0.65, 0.7], [0, 1]);
    const powerY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

    return (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12 lg:p-24">
            {/* GLOBAL OVERLAY ELEMENTS (Decorations) */}
            <div className="absolute top-1/2 right-6 h-32 w-1 -translate-y-1/2 bg-white/10" />
            <div
                className="absolute bottom-12 left-12 h-1 w-32"
                style={{ backgroundColor: themeColor }}
            />

            {/* HERO PHASE - Moved up and left, smaller width */}
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="absolute top-24 left-6 md:left-12 max-w-md">
                <h1 className="font-russo text-4xl md:text-5xl uppercase leading-none tracking-tighter text-white drop-shadow-2xl">
                    {car.hero.title}
                </h1>
                <div className="mt-4 flex items-center gap-4">
                    <span
                        className="px-3 py-1 font-russo text-lg text-white skew-x-[-12deg] inline-block"
                        style={{ backgroundColor: themeColor }}
                    >
                        <span className="skew-x-[12deg] inline-block">{car.hero.badge}</span>
                    </span>
                    <p className="font-saira text-base text-gray-300 uppercase tracking-widest">
                        {car.hero.tagline}
                    </p>
                </div>
            </motion.div>

            {/* STANCE PHASE - Moved further down and left, restricted width */}
            <motion.div style={{ opacity: stanceOpacity, x: stanceX }} className="absolute bottom-12 left-6 md:left-12 max-w-sm">
                <div className="border-l-4 pl-5" style={{ borderColor: themeColor }}>
                    <h2 className="font-russo text-3xl md:text-4xl uppercase text-white mb-2">
                        {car.stance.title}
                    </h2>
                    <p className="font-saira text-sm text-gray-400 mb-4">
                        {car.stance.description}
                    </p>
                    <ul className="space-y-1">
                        {car.stance.specs.map((spec, i) => (
                            <li key={i} className="flex items-center gap-3 font-saira text-xs text-metallic-silver uppercase tracking-wider">
                                <div className="h-1 w-1" style={{ backgroundColor: themeColor }} />
                                {spec}
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.div>

            {/* POWER PHASE - Moved up and right, restricted width */}
            <motion.div style={{ opacity: powerOpacity, y: powerY }} className="absolute top-24 right-6 md:right-12 text-right max-w-sm">
                <h2 className="font-russo text-4xl md:text-5xl uppercase text-white mb-4 leading-none layer-shadow">
                    {car.power.title}
                </h2>
                <div className="flex flex-col gap-4 items-end">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 skew-x-[-12deg] w-full">
                        <div className="skew-x-[12deg] flex justify-between items-end border-b border-white/20 pb-2 mb-2">
                            <span className="font-saira text-gray-400 uppercase text-[10px]">Engine</span>
                            <span className="font-russo text-xl text-white">{car.power.engine}</span>
                        </div>
                        <div className="skew-x-[12deg] flex justify-between items-end border-b border-white/20 pb-2 mb-2">
                            <span className="font-saira text-gray-400 uppercase text-[10px]">Torque</span>
                            <span className="font-russo text-xl text-white">{car.power.torque}</span>
                        </div>
                        <div className="skew-x-[12deg] flex justify-between items-end">
                            <span className="font-saira text-gray-400 uppercase text-[10px]">Power</span>
                            <span className="font-russo text-2xl" style={{ color: themeColor }}>{car.power.hp}</span>
                        </div>
                    </div>
                    <p className="font-saira text-gray-400 text-[10px] max-w-[200px]">
                        {car.power.description}
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

