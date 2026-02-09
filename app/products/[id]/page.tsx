import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetails } from '@/components/products/ProductDetails';
import { PRODUCTS } from '@/lib/constants';

interface ProductPageProps {
    params: {
        id: string;
    };
}

export async function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        id: product.id,
    }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const product = PRODUCTS.find((p) => p.id === params.id);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: `${product.title} | R Storage`,
        description: product.description,
    };
}

export default function ProductPage({ params }: ProductPageProps) {
    const product = PRODUCTS.find((p) => p.id === params.id);

    if (!product) {
        notFound();
    }

    // Ensure features array exists even if optional in type
    const productWithFeatures = {
        ...product,
        features: product.features || []
    };

    return <ProductDetails product={productWithFeatures} />;
}
