"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Category, Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import ProductSkeleton from "@/components/ProductSkeleton";

const BASE_URL = "https://openapi.programming-hero.com/api/bazardor";

export default function CategoryPage() {
    const params = useParams();
    const slug = String(params.slug || "");

    const [category, setCategory] = useState<Category | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState<"default" | "low-to-high" | "high-to-low">("default");

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                const [catRes, prodRes] = await Promise.all([
                    fetch(`${BASE_URL}/categories`),
                    fetch(`${BASE_URL}/products?category=${encodeURIComponent(slug)}`),
                ]);

                const categories: Category[] = await catRes.json();
                const foundCat = categories.find((c) => c.slug === slug || c.id === slug) || null;
                setCategory(foundCat);

                if (foundCat) {
                    const prods: Product[] = await prodRes.json();
                    setProducts(prods);
                } else {
                    setProducts([]);
                }
            } catch {
                setCategory(null);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        }

        if (slug) loadData();
    }, [slug]);

    // দাম অনুযায়ী সর্টিং (সংখ্যা হিসেবে)
    const sortedProducts = [...products].sort((a, b) => {
        if (sortBy === "low-to-high") return a.today - b.today;
        if (sortBy === "high-to-low") return b.today - a.today;
        return 0;
    });

    // Loading state
    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
                <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
                <ProductSkeleton count={8} />
            </div>
        );
    }

    // Empty / Invalid category state
    if (!category || products.length === 0) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-20 text-center space-y-4">
                <div className="text-6xl">😕</div>
                <h1 className="text-2xl font-bold text-gray-800">
                    দুঃখিত! এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি
                </h1>
                <p className="text-gray-500">
                    আপনি যে ক্যাটাগরিটি খুঁজছেন তা সঠিক নয় অথবা বর্তমানে কোনো পণ্য নেই।
                </p>
                <Link
                    href="/"
                    className="inline-block bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-700"
                >
                    হোম পেজে ফিরে যান
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
            {/* Header & Sort Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <span>{category.icon}</span>
                    <span>{category.nameBn}</span>
                </h1>

                <div className="flex items-center gap-2">
                    <label htmlFor="sort" className="text-sm font-medium text-gray-600">
                        সাজান:
                    </label>
                    <select
                        id="sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as "default" | "low-to-high" | "high-to-low")}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                        <option value="default">ডিফল্ট</option>
                        <option value="low-to-high">দাম: কম থেকে বেশি</option>
                        <option value="high-to-low">দাম: বেশি থেকে কম</option>
                    </select>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}