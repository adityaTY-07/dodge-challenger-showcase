"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollVideo from "@/components/ScrollVideo";
import CarHUD from "@/components/CarHUD";
import SpecsSection from "@/components/SpecsSection";
import PerformanceSection from "@/components/PerformanceSection";
import { CarConfig } from "@/types";

interface CarShowcaseProps {
    car: CarConfig;
    onRemove?: (id: string) => void;
}

export default function CarShowcase({ car, onRemove }: CarShowcaseProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <div className="relative group">
            {/* REMOVE BUTTON - Visible on hover or focus, absolute top right */}
            {onRemove && (
                <button
                    onClick={() => onRemove(car.id)}
                    className="absolute top-24 right-6 z-50 px-4 py-2 bg-red-900/80 text-white font-russo text-sm uppercase skew-x-[-12deg] hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100 duration-300"
                    title="Remove this vehicle"
                >
                    <span className="skew-x-[12deg] inline-block">Remove Vehicle</span>
                </button>
            )}
            {/* SCROLL SEQUENCE (Locked for 800vh - Faster Scroll) */}
            <section ref={containerRef} className="relative h-[800vh]">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <ScrollVideo
                            scrollYProgress={scrollYProgress}
                            videoSrc={car.assets.video.path}
                            duration={car.assets.video.duration}
                            startOffset={car.assets.video.startOffset}
                        />
                    </div>
                    <div className="absolute inset-0 z-10">
                        <CarHUD
                            scrollYProgress={scrollYProgress}
                            car={car.content}
                            themeColor={car.themeColor}
                        />
                    </div>
                </div>
            </section>

            {/* DETAILS SECTIONS */}
            <div className="relative z-20 bg-dodge-black">
                <SpecsSection specs={car.specs} themeColor={car.themeColor} />
                <PerformanceSection data={car.content.performance} themeColor={car.themeColor} />
            </div>
        </div>
    );
}
