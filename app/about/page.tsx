import type { Metadata } from 'next';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About Us | R Storage',
    description: 'Learn about R Storage - our history, mission, and commitment to quality industrial storage solutions.',
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">About R Storage</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            Building the future of industrial storage since 2013.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20">
                <div className="container-width">
                    <div className="max-w-4xl mx-auto">
                        <AnimatedSection className="prose prose-lg prose-slate mx-auto">
                            <h2 className="font-heading font-bold text-3xl mb-6 text-slate-900">Our Story</h2>
                            <p className="mb-6">
                                R Storage (formerly Well India Racking System) was incorporated in 2013, as a manufacturer of a wide range of Heavy Duty Racks, Mezzanine Floors, Display Racks, Slotted Angle Racks, Industrial Storage Racks, etc. We have constructed a wide and well-functional infrastructural unit that plays an important role in the growth of our company.
                            </p>
                            <p className="mb-6">
                                Under the headship of our mentor <strong>Mr. Arif Saifi</strong>, we have gained a huge clientele across the nation by offering high-quality storage solutions at reasonable rates within promised time-frames.
                            </p>

                            <h2 className="font-heading font-bold text-3xl mb-6 mt-12 text-slate-900">Our Expertise</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                    <h3 className="font-bold mb-2">Manufacturing</h3>
                                    <p className="text-sm text-slate-600">Full-scale production of heavy-duty and retail racking systems.</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                    <h3 className="font-bold mb-2">Installation</h3>
                                    <p className="text-sm text-slate-600">Professional onsite installation services for all storage types.</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                    <h3 className="font-bold mb-2">Onsite Support</h3>
                                    <p className="text-sm text-slate-600">Continuous support and maintenance for your warehouse systems.</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                    <h3 className="font-bold mb-2">Custom Design</h3>
                                    <p className="text-sm text-slate-600">Tailored storage solutions designed for your unique facility.</p>
                                </div>
                            </div>

                            <h2 className="font-heading font-bold text-3xl mb-6 mt-12 text-slate-900">Why Choose Us?</h2>
                            <p className="mb-6">
                                Our products are highly regarded for their distinctive designs and unsurpassable quality. Following factors have been contributive towards our success:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 mb-8">
                                <li>Distinctive and aesthetic design standards</li>
                                <li>Elevated quality standards using premium materials</li>
                                <li>Long-lasting relationships with customers and partners</li>
                                <li>High ethical and fair business policies</li>
                                <li>Competitive price structure and timely delivery</li>
                                <li>Experienced professional engineering team</li>
                            </ul>
                        </AnimatedSection>

                        <div className="mt-12 text-center">
                            <Link href="/contact">
                                <Button size="lg">Contact Us Today</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
