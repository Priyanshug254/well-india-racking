"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Warehouse, Layers, Box, ShoppingCart, ShieldCheck, PenTool } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { fadeUpStagger, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";

const SERVICES = [
    {
        icon: <Warehouse className="h-10 w-10 text-primary" />,
        title: "Industrial Warehousing",
        description: "Heavy-duty pallet racking systems designed for high-density storage and easy access.",
        link: "/products/industrial-storage-rack"
    },
    {
        icon: <Layers className="h-10 w-10 text-accent" />,
        title: "Mezzanine Floors",
        description: "Custom-built modular floors that double your warehouse operational floor space.",
        link: "/products/mezzanine-floor"
    },
    {
        icon: <ShoppingCart className="h-10 w-10 text-blue-500" />,
        title: "Retail & Display",
        description: "Aesthetic display racks for supermarkets and retail stores to maximize product visibility.",
        link: "/products/display-rack"
    },
    {
        icon: <Box className="h-10 w-10 text-indigo-500" />,
        title: "Slotted Angle Racks",
        description: "Versatile and adjustable shelving solutions for light to medium storage needs.",
        link: "/products/slotted-angle-racks"
    },
    {
        icon: <ShieldCheck className="h-10 w-10 text-green-500" />,
        title: "Safety Inspections",
        description: "Regular safety audits and maintenance services for your racking systems.",
        link: "/services/inspections"
    },
    {
        icon: <PenTool className="h-10 w-10 text-orange-500" />,
        title: "Custom Design",
        description: "Tailored storage solutions designed specifically for your unique facility requirements.",
        link: "/services/design"
    }
];

export function ServicesGrid() {
    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container-width relative z-10">
                <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">Our Expertise</span>
                    <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-slate-900">
                        Comprehensive Storage Solutions
                    </h2>
                    <p className="text-slate-600 text-lg">
                        We deliver end-to-end racking systems that optimize space, improve safety, and enhance operational efficiency.
                    </p>
                </AnimatedSection>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={fadeUpStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={fadeUp}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500" />

                            <div className="mb-6 relative z-10 bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-colors">
                                {service.icon}
                            </div>

                            <h3 className="font-heading font-bold text-xl mb-3 text-slate-900 group-hover:text-primary transition-colors relative z-10">
                                {service.title}
                            </h3>

                            <p className="text-slate-600 mb-6 leading-relaxed relative z-10">
                                {service.description}
                            </p>

                            <Link href={service.link} className="inline-flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform relative z-10">
                                Learn more <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
