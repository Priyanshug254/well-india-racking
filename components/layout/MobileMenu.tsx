"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { X, Phone, Mail, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const pathname = usePathname();

    // Lock body scroll when menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const menuVariants: Variants = {
        closed: {
            opacity: 0,
            x: "100%",
            transition: { duration: 0.3, ease: "easeIn" }
        },
        open: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.4, ease: "easeOut" }
        }
    };

    const linkVariants = {
        closed: { opacity: 0, x: 20 },
        open: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: 0.1 + i * 0.05, duration: 0.3 }
        })
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 md:hidden"
                    />
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-y-0 right-0 w-[85%] max-w-sm bg-white shadow-2xl z-50 flex flex-col md:hidden"
                    >
                        <div className="flex items-center justify-between p-5 border-b">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                    R
                                </div>
                                <span className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                                    R Storage
                                </span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                            >
                                <X className="h-6 w-6 text-slate-500" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto py-6 px-5 space-y-6">
                            <nav className="flex flex-col gap-2">
                                {NAV_LINKS.map((link, i) => (
                                    <motion.div
                                        key={link.href}
                                        custom={i}
                                        variants={linkVariants}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={onClose}
                                            className={cn(
                                                "flex items-center justify-between p-3 rounded-lg text-lg font-medium transition-colors",
                                                pathname === link.href
                                                    ? "bg-primary/5 text-primary"
                                                    : "text-slate-700 hover:bg-slate-50"
                                            )}
                                        >
                                            {link.name}
                                            <ChevronRight className="h-5 w-5 opacity-50" />
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <div className="border-t pt-6 space-y-4">
                                <Link href="/contact" onClick={onClose} className="block">
                                    <Button className="w-full">Get a Quote</Button>
                                </Link>

                                <div className="space-y-3 text-sm text-slate-600 mt-6">
                                    <a href={`tel:${SITE_CONFIG.contact.phone}`} className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Phone className="h-4 w-4" />
                                        </div>
                                        {SITE_CONFIG.contact.phone}
                                    </a>
                                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Mail className="h-4 w-4" />
                                        </div>
                                        {SITE_CONFIG.contact.email}
                                    </a>
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                            <MapPin className="h-4 w-4" />
                                        </div>
                                        <span>{SITE_CONFIG.contact.address}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
