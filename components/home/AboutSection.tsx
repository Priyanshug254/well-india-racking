"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image"; // Placeholder for now, can use next/image later if we have real images
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const FEATURES = [
    "Premium Quality Steel & Materials",
    "Customized Design & Engineering",
    "Quick Installation & Support",
    "Cost-Effective Storage Solutions"
];

export function AboutSection() {
    const ref = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section ref={ref} className="py-24 bg-white overflow-hidden">
            <div className="container-width">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative">
                        <motion.div
                            style={{ y }}
                            className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                        >
                            {/* Placeholder for About Image - Using a gradient/pattern for now */}
                            <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 to-slate-300 relative">
                                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070')] bg-cover bg-center">
                                    <div className="absolute inset-0 bg-slate-900/10"></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Decorative background elements */}
                        <div className="absolute -bottom-10 -left-10 w-full h-full bg-primary/5 rounded-2xl -z-10" />
                        <div className="absolute -top-5 -right-5 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />

                        {/* Experience Badge */}
                        <AnimatedSection
                            animation="scale-up"
                            delay={0.4}
                            className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-slate-100 z-20"
                        >
                            <div className="text-center">
                                <span className="block text-4xl font-bold text-primary font-heading">10+</span>
                                <span className="text-sm text-slate-600 font-medium">Years of<br />Experience</span>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Text Side */}
                    <div className="w-full lg:w-1/2">
                        <AnimatedSection>
                            <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">Who We Are</span>
                            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-slate-900 leading-tight">
                                Transforming Spaces with Innovative <span className="text-primary">Racking Systems</span>
                            </h2>
                            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                                R Storage (formerly Well India Racking System) was incorporated in 2013 with a vision to revolutionize industrial storage. We specialize in manufacturing high-quality heavy-duty racks, mezzanine floors, and display units that maximize your operational efficiency.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                {FEATURES.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                                        <span className="text-slate-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Link href="/about">
                                <Button size="lg" className="min-w-[160px]">
                                    More About Us
                                </Button>
                            </Link>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
}
