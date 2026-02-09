import type { Metadata } from 'next';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ServicesGrid } from '@/components/home/ServicesGrid';

export const metadata: Metadata = {
    title: 'Our Services | Well India Racking',
    description: 'Installation, maintenance, and custom design services for industrial racking systems.',
};

export default function ServicesPage() {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Our Services</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            Comprehensive racking solutions from design to installation.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <ServicesGrid />

            {/* Additional service details could go here */}
        </div>
    );
}
