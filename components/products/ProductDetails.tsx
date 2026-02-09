"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface ProductDetailsProps {
    product: {
        id: string;
        title: string;
        description: string;
        image: string;
        features?: string[];
        subProducts?: {
            title: string;
            price?: string;
            minOrder?: string;
            description?: string;
        }[];
    };
}

export function ProductDetails({ product }: ProductDetailsProps) {
    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="container-width relative z-10">
                    <Link href="/products" className="inline-flex items-center text-slate-300 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
                    </Link>
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">{product.title}</h1>
                        <div className="h-1 w-20 bg-accent rounded-full"></div>
                    </AnimatedSection>
                </div>
            </section>

            {/* Content */}
            <section className="py-20">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 aspect-[4/3]"
                        >
                            {/* Valid placeholder image since we don't have real ones yet */}
                            <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 font-medium bg-[url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072')] bg-cover bg-center">
                                <div className="absolute inset-0 bg-black/10"></div>
                            </div>
                        </motion.div>

                        {/* Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="font-heading font-bold text-2xl mb-6 text-slate-900">Product Overview</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                {product.description}
                            </p>

                            {product.subProducts && product.subProducts.length > 0 && (
                                <div className="mb-8 p-6 bg-slate-50 rounded-xl border border-slate-100">
                                    <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                                        <ArrowRight className="h-4 w-4 text-primary" /> Jump to Variations
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {product.subProducts.map((sub, idx) => (
                                            <a
                                                key={idx}
                                                href={`#${sub.title.toLowerCase().replace(/\s+/g, '-')}`}
                                                className="px-3 py-1.5 bg-white text-xs font-medium text-slate-700 rounded-full border border-slate-200 hover:border-primary hover:text-primary transition-colors transition-all"
                                            >
                                                {sub.title}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {product.features && product.features.length > 0 && (
                                <>
                                    <h3 className="font-bold text-lg mb-4 text-slate-900">Key Features</h3>
                                    <ul className="space-y-3 mb-10">
                                        {product.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center text-slate-600">
                                                <CheckCircle2 className="h-5 w-5 text-accent mr-3 shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/contact">
                                    <Button size="lg" className="w-full sm:w-auto">Request Quote</Button>
                                </Link>
                                <Link href="tel:+919999999999">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">Call for Inquiry</Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sub Products */}
                    {product.subProducts && product.subProducts.length > 0 && (
                        <AnimatedSection className="mt-20 border-t pt-16">
                            <h2 className="font-heading font-bold text-3xl mb-12 text-slate-900 text-center">Available Models & Variations</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {product.subProducts.map((sub, idx) => (
                                    <div
                                        key={idx}
                                        id={sub.title.toLowerCase().replace(/\s+/g, '-')}
                                        className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow scroll-mt-24"
                                    >
                                        <h3 className="font-bold text-xl mb-3 text-slate-900">{sub.title}</h3>
                                        {sub.description && <p className="text-slate-600 text-sm mb-4">{sub.description}</p>}
                                        <div className="space-y-2 mb-6">
                                            {sub.price && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-500">Price:</span>
                                                    <span className="font-semibold text-primary">{sub.price}</span>
                                                </div>
                                            )}
                                            {sub.minOrder && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-500">Min Order:</span>
                                                    <span className="font-medium text-slate-900">{sub.minOrder}</span>
                                                </div>
                                            )}
                                        </div>
                                        <Link href="/contact" className="block">
                                            <Button variant="outline" size="sm" className="w-full">Get Quote</Button>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    )}
                </div>
            </section>
        </div>
    );
}
