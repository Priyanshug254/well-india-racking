"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";
import { Button } from "@/components/ui/Button";
import { Phone, Menu } from "lucide-react";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const pathname = usePathname();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-md py-3"
                    : "bg-transparent py-5"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container-width flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
                        R
                    </div>
                    <div className="flex flex-col">
                        <span className={cn(
                            "font-heading font-bold text-lg leading-tight",
                            isScrolled ? "text-primary" : "text-primary dark:text-white"
                        )}>
                            {SITE_CONFIG.name}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium tracking-wider">STORAGE SYSTEMS</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors relative hover:text-primary",
                                pathname === link.href
                                    ? "text-primary"
                                    : isScrolled ? "text-slate-600" : "text-slate-700"
                            )}
                        >
                            {link.name}
                            {pathname === link.href && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link href={`tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, '')}`}>
                        <Button variant="ghost" size="sm" className="hidden lg:flex" icon={<Phone className="h-4 w-4" />}>
                            {SITE_CONFIG.contact.phone}
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button size="sm">Get Quote</Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-slate-700"
                    onClick={() => setIsMobileMenuOpen(true)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
            />
        </motion.header>
    );
}
