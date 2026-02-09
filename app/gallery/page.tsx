import type { Metadata } from 'next';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

export const metadata: Metadata = {
    title: 'Our Services | R Storage',
    description: 'Installation, maintenance, and custom design services for industrial racking systems.',
};

export default function GalleryPage() {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Project Gallery</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            See our work in action. Leading industries trust our storage solutions.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20 text-center">
                <div className="container-width">
                    <p className="text-slate-600">Gallery grid coming soon...</p>
                    {/* Gallery implementation will go here */}
                </div>
            </section>
        </div>
    );
}
