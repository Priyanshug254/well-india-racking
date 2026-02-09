import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'Contact Us | Well India Racking',
    description: 'Get in touch with Well India Racking for inquiries about industrial storage racks, mezzanine floors, and display systems.',
};

export default function ContactPage() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header Section */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/hero-bg.svg')] bg-cover opacity-20"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Contact Us</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            Have questions or need a quote? Reach out to our team of experts.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <div>
                            <AnimatedSection delay={0.2} className="mb-12">
                                <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">Get In Touch</span>
                                <h2 className="font-heading font-bold text-3xl mb-6 text-slate-900">
                                    Lets Discuss Your Storage Needs
                                </h2>
                                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                                    Whether you need a custom warehouse racking system or a retail display solution, our team is here to help you find the perfect fit.
                                </p>

                                <div className="space-y-8">
                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                                            <Phone className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                                            <p className="text-slate-600 mb-1">Mon-Sat from 9am to 7pm</p>
                                            <a href={`tel:${SITE_CONFIG.contact.phone}`} className="text-lg font-medium text-primary hover:text-primary-dark transition-colors">
                                                {SITE_CONFIG.contact.phone}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                                            <Mail className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                                            <p className="text-slate-600 mb-1">Our friendly team is here to help.</p>
                                            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-lg font-medium text-primary hover:text-primary-dark transition-colors">
                                                {SITE_CONFIG.contact.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                            <MapPin className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1">Visit Us</h3>
                                            <p className="text-slate-600 mb-1">{SITE_CONFIG.contact.address}</p>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Contact Form */}
                        <div className="-mt-10 lg:mt-0">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[400px] w-full bg-slate-200">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111989.31313237658!2d77.324987!3d28.679079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1bb41c504af%3A0xdb83b4ef9d9fa797!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1652236940625!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
            </section>
        </div>
    );
}
