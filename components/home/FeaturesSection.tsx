"use client";

import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { fadeUpStagger, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";
import { Settings, Truck, Award, Headphones, Shield, Zap } from "lucide-react";

const FEATURES = [
    {
        icon: <Award className="h-8 w-8 text-white" />,
        title: "Premium Quality",
        description: "We use high-grade steel and advanced manufacturing processes to ensure durability.",
        color: "bg-blue-500"
    },
    {
        icon: <Settings className="h-8 w-8 text-white" />,
        title: "Custom Solutions",
        description: "Every racking system is tailored to your specific warehouse layout and needs.",
        color: "bg-indigo-500"
    },
    {
        icon: <Shield className="h-8 w-8 text-white" />,
        title: "Safety First",
        description: "Our designs comply with international safety standards to protect your workforce.",
        color: "bg-emerald-500"
    },
    {
        icon: <Zap className="h-8 w-8 text-white" />,
        title: "Fast Installation",
        description: "Professional installation teams ensure quick setup with minimal disruption.",
        color: "bg-amber-500"
    },
    {
        icon: <Truck className="h-8 w-8 text-white" />,
        title: "Pan-India Delivery",
        description: "We supply and install racking systems across all major cities in India.",
        color: "bg-orange-500"
    },
    {
        icon: <Headphones className="h-8 w-8 text-white" />,
        title: "Expert Support",
        description: "Dedicated customer support for maintenance, upgrades, and consultations.",
        color: "bg-rose-500"
    }
];

export function FeaturesSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container-width">
                <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">Why Choose Us</span>
                    <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-slate-900">
                        The Well India Advantage
                    </h2>
                    <p className="text-slate-600 text-lg">
                        We don't just sell racks; we deliver optimized storage solutions that drive your business growth.
                    </p>
                </AnimatedSection>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={fadeUpStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {FEATURES.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeUp}
                            className="flex gap-6 p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all duration-300 group"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shrink-0`}>
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="font-heading font-bold text-xl mb-2 text-slate-900">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
