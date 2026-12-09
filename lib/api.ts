import { Category, Product } from "@/types";

const BASE_URL = "https://openapi.programming-hero.com/api/bazardor";

export async function getProducts(category?: string): Promise<Product[]> {
    const url = category
        ? `${BASE_URL}/products?category=${encodeURIComponent(category)}`
        : `${BASE_URL}/products`;

    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
    const products = await getProducts();
    return products.find((p) => p.slug === slug || String(p.id) === slug) || null;
}

export async function getCategories(): Promise<Category[]> {
    const res = await fetch(`${BASE_URL}/categories`, {
        next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
    const categories = await getCategories();
    return categories.find((c) => c.slug === slug || c.id === slug) || null;
}