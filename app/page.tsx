import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { StatsCounter } from '@/components/home/StatsCounter';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Industrial Storage Racks Manufacturer | Well India Racking',
  description: 'Well India Racking System - Leading manufacturer of industrial storage racks, mezzanine floors, display racks, and heavy-duty shelving solutions in India.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesGrid />
      <StatsCounter />
      <FeaturesSection />

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-10"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>

        <div className="container-width relative z-10 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
            Ready to Optimize Your Storage Space?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Get a free consultation and quote for your warehouse or retail space today. Our experts are ready to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="min-w-[200px] text-slate-900 font-bold">
                Get Free Quote
              </Button>
            </Link>
            <Link href="tel:+919876543210">
              <Button size="lg" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-primary">
                Call Us Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
