import type { Metadata } from 'next';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About Us | Well India Racking',
    description: 'Learn about Well India Racking - our history, mission, and commitment to quality industrial storage solutions.',
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">About Well India Racking</h1>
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
                                Well India Racking System was incorporated in 2013, as a manufacturer of a wide range of Heavy Duty Racks, Mezzanine Floors, Display Racks, Slotted Angle Racks, Industrial Storage Racks, etc. We have constructed a wide and well-functional infrastructural unit that plays an important role in the growth of our company.
                            </p>
                            <p className="mb-6">
                                We offer these products at reasonable rates and deliver these within the promised time-frame. Under the headship of our mentor Mr. Arif Saifi, we have gained a huge clientele across the nation.
                            </p>

                            <h2 className="font-heading font-bold text-3xl mb-6 mt-12 text-slate-900">Why Choose Us?</h2>
                            <p className="mb-6">
                                We are a unique name in the industry to provide our prestigious clients an exclusive range of products. Major features of our company include:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 mb-8">
                                <li>Experienced professional team</li>
                                <li>Client-centric approach</li>
                                <li>Competitive price structure</li>
                                <li>Timely delivery</li>
                                <li>Qualitative range of products</li>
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
