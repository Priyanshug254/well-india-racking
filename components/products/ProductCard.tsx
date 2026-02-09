"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    href: string;
}

export function ProductCard({ title, description, image, href }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
        >
            <div className="relative h-64 overflow-hidden bg-slate-100">
                {/* Valid placeholder image since we don't have real ones yet */}
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 font-medium bg-[url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    Premium
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-xl mb-2 text-slate-900 group-hover:text-primary transition-colors">
                    {title}
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-2 flex-1">
                    {description}
                </p>

                <Link href={href} className="mt-auto">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </motion.div>
    );
}
