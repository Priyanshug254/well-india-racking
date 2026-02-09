import type { Metadata } from 'next';
import { ProductCard } from '@/components/products/ProductCard';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { PRODUCTS } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'Our Products | Well India Racking',
    description: 'Explore our range of industrial storage racks, mezzanine floors, and display systems.',
};

export default function ProductsPage() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-10"></div>
                <div className="container-width relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Our Products</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            High-quality storage solutions designed to optimize your space and efficiency.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-20">
                <div className="container-width">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {PRODUCTS.map((product) => (
                            <ProductCard
                                key={product.id}
                                image={product.image}
                                title={product.title}
                                description={product.description}
                                href={product.href}
                                id={product.id}
                            />
                        ))}

                        {/* Adding some more dummy products to fill the grid */}
                        {[1, 2, 3].map((i) => (
                            <ProductCard
                                key={`extra-${i}`}
                                id={`extra-${i}`}
                                image="/images/placeholder.jpg"
                                title={`Heavy Duty Rack Type ${i}`}
                                description="Specialized heavy duty racking system for industrial applications and massive loads."
                                href="/products"
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
