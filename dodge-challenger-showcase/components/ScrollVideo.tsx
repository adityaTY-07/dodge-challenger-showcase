"use client";

import { MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface ScrollVideoProps {
    scrollYProgress: MotionValue<number>;
    videoSrc: string;
    duration: number;
    startOffset: number;
}

export default function ScrollVideo({
    scrollYProgress,
    videoSrc,
    duration,
    startOffset,
}: ScrollVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    // Map 0-1 scroll progress to startOffset-duration seconds
    const videoTime = useTransform(scrollYProgress, [0, 1], [startOffset, duration]);
    const [isReady, setIsReady] = useState(false);
    // Use a state for the video source to ensure it stays stable across renders
    // and only updates when we explicitly want it to (client-side).
    // Initializing with the base src avoids hydration mismatch, but we'll append the cache buster in useEffect.
    const [currentSrc, setCurrentSrc] = useState(videoSrc);

    // Smooth scrubbing logic
    useMotionValueEvent(videoTime, "change", (targetTime) => {
        const video = videoRef.current;
        if (!video || !Number.isFinite(targetTime)) return;

        // METHOD 1: The "Seeking Guard"
        // Only update if not currently seeking. This prevents the "freeze until stop" issue 
        // caused by the browser queueing too many seek requests for long-GOP videos.
        if (!video.seeking) {
            video.currentTime = targetTime;
        }
    });

    // Handle cache busting on mount only
    useEffect(() => {
        // We set the cache-busted URL here (client-side only) to avoid hydration mismatches
        setCurrentSrc(`${videoSrc}?v=${new Date().getTime()}`);
    }, [videoSrc]);

    // Ensure video is loaded and ready
    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.pause(); // Ensure it doesn't auto-play
        }
    }, [currentSrc]); // Re-run if src changes

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = startOffset;
            // Small delay to ensure the frame is rendered before showing
            setTimeout(() => setIsReady(true), 100);
        }
    };

    return (
        <div className="relative h-full w-full bg-dodge-black">
            <video
                ref={videoRef}
                src={currentSrc}
                className={`h-full w-full object-cover transition-opacity duration-700 ${isReady ? "opacity-100" : "opacity-0"}`}
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={handleLoadedMetadata}
            />
            {/* Overlay to ensure text readability if video is too bright */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        </div>
    );
}
