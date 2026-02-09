"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setStatus("success");
        // Reset after showing success
        // setTimeout(() => setStatus("idle"), 5000);
    };

    if (status === "success") {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center py-16"
            >
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600 mb-8">
                    Thank you for contacting us. Our team will get back to you shortly.
                </p>
                <Button onClick={() => setStatus("idle")} variant="outline">
                    Send Another Message
                </Button>
            </motion.div>
        );
    }

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="space-y-2 mb-6">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={handleChange}
                />
            </div>

            <div className="space-y-2 mb-6">
                <label htmlFor="subject" className="text-sm font-medium text-slate-700">Interested In</label>
                <select
                    id="subject"
                    name="subject"
                    className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-white"
                    value={formState.subject}
                    onChange={handleChange}
                >
                    <option value="">Select a product/service</option>
                    <option value="Industrial Storage Rack">Industrial Storage Rack</option>
                    <option value="Mezzanine Floor">Mezzanine Floor</option>
                    <option value="Display Rack">Display Rack</option>
                    <option value="Slotted Angle Rack">Slotted Angle Rack</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="space-y-2 mb-8">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full p-4 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none"
                    placeholder="Tell us about your requirements..."
                    value={formState.message}
                    onChange={handleChange}
                ></textarea>
            </div>

            <Button
                type="submit"
                size="lg"
                className="w-full"
                isLoading={status === "submitting"}
                icon={<Send className="h-4 w-4" />}
            >
                Send Message
            </Button>
        </motion.form>
    );
}
