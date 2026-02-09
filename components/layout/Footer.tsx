"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SITE_CONFIG, NAV_LINKS, PRODUCTS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
            <div className="container-width">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                    R
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-heading font-bold text-lg leading-tight text-white">
                                        {SITE_CONFIG.name}
                                    </span>
                                    <span className="text-[10px] text-slate-400 font-medium tracking-wider">STORAGE SYSTEMS</span>
                                </div>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Leading manufacturer of industrial storage solutions. We provide high-quality racks, mezzanine floors, and display systems optimized for your space.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialLink href={SITE_CONFIG.socials.facebook} icon={<Facebook className="h-5 w-5" />} />
                            <SocialLink href={SITE_CONFIG.socials.twitter} icon={<Twitter className="h-5 w-5" />} />
                            <SocialLink href={SITE_CONFIG.socials.instagram} icon={<Instagram className="h-5 w-5" />} />
                            <SocialLink href={SITE_CONFIG.socials.linkedin} icon={<Linkedin className="h-5 w-5" />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-6 text-white">Quick Links</h3>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-primary-light transition-colors flex items-center gap-2 group text-sm"
                                    >
                                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-6 text-white">Our Products</h3>
                        <ul className="space-y-3">
                            {PRODUCTS.slice(0, 5).map((product) => (
                                <li key={product.id}>
                                    <Link
                                        href={product.href}
                                        className="text-slate-400 hover:text-primary-light transition-colors text-sm"
                                    >
                                        {product.title}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/products"
                                    className="text-primary-light hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-1"
                                >
                                    View All Products <ArrowRight className="h-3 w-3" />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-6 text-white">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-slate-400">
                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <span>{SITE_CONFIG.contact.address}</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-400">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <a href={`tel:${SITE_CONFIG.contact.phone}`} className="hover:text-white transition-colors">
                                    {SITE_CONFIG.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-400">
                                <Mail className="h-5 w-5 text-primary shrink-0" />
                                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                                    {SITE_CONFIG.contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm">
                        © {currentYear} {SITE_CONFIG.name}. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
        >
            {icon}
        </motion.a>
    );
}
