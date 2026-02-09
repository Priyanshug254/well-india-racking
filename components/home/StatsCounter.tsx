"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";
import { Users, Building2, PackageCheck, Globe } from "lucide-react";

interface CounterProps {
    value: number;
    label: string;
    suffix?: string;
    icon: React.ReactNode;
}

function Counter({ value, label, suffix = "+", icon }: CounterProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        damping: 30,
        stiffness: 100,
    });

    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            setDisplayValue(Math.floor(latest));
        });
    }, [springValue]);

    return (
        <div ref={ref} className="text-center group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center text-primary-light group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <div className="text-4xl md:text-5xl font-bold font-heading text-white mb-2">
                {displayValue}{suffix}
            </div>
            <div className="text-slate-400 font-medium tracking-wide text-sm uppercase">
                {label}
            </div>
        </div>
    );
}

export function StatsCounter() {
    const stats = [
        { value: 10, label: "Years Experience", icon: <Building2 className="h-6 w-6" /> },
        { value: 500, label: "Projects Completed", icon: <PackageCheck className="h-6 w-6" /> },
        { value: 200, label: "Happy Clients", icon: <Users className="h-6 w-6" /> },
        { value: 50, label: "Cities Covered", icon: <Globe className="h-6 w-6" /> },
    ];

    return (
        <section className="py-20 bg-slate-900 border-y border-slate-800 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#4f46e5 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

            <div className="container-width relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <Counter
                            key={idx}
                            value={stat.value}
                            label={stat.label}
                            icon={stat.icon}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
