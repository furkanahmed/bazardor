"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Product } from "@/types";
import { useSession } from "@/lib/auth-client";
import { toBanglaNumber, formatUnitBn } from "@/lib/utils";

const BASE_URL = "https://openapi.programming-hero.com/api/bazardor";

export default function ProductDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const slug = String(params.slug || "");

    const { data: session, isPending } = useSession();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    // Protected route check
    useEffect(() => {
        if (!isPending && !session?.user) {
            toast.error("বিস্তারিত দেখতে অনুগ্রহ করে সাইন ইন করুন!", { id: "auth-required" });
            router.replace("/signin");
        }
    }, [isPending, session, router]);

    // Fetch product details
    useEffect(() => {
        async function loadProduct() {
            setLoading(true);
            try {
                const res = await fetch(`${BASE_URL}/products`);
                const products: Product[] = await res.json();
                const found = products.find((p) => p.slug === slug || String(p.id) === slug) || null;
                setProduct(found);
            } catch {
                setProduct(null);
            } finally {
                setLoading(false);
            }
        }

        if (session?.user && slug) {
            loadProduct();
        }
    }, [session, slug]);

    if (isPending || !session?.user || loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-10 space-y-6 animate-pulse">
                <div className="h-10 bg-gray-200 rounded w-1/2" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="h-24 bg-gray-200 rounded-xl" />
                    <div className="h-24 bg-gray-200 rounded-xl" />
                    <div className="h-24 bg-gray-200 rounded-xl" />
                </div>
                <div className="h-64 bg-gray-200 rounded-xl" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
                <div className="text-6xl">😕</div>
                <h1 className="text-2xl font-bold text-gray-800">পণ্যটি পাওয়া যায়নি</h1>
                <p className="text-gray-500">আপনি যে পণ্যটি খুঁজছেন তা সঠিক নয়।</p>
                <Link
                    href="/"
                    className="inline-block bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-700"
                >
                    হোম পেজে ফিরে যান
                </Link>
            </div>
        );
    }

    // Price summary calculations
    const minPrices = product.markets.map((m) => m.min);
    const maxPrices = product.markets.map((m) => m.max);
    const lowestPrice = minPrices.length > 0 ? Math.min(...minPrices) : product.today;
    const highestPrice = maxPrices.length > 0 ? Math.max(...maxPrices) : product.today;
    const avgPrice =
        product.markets.length > 0
            ? Math.round(
                product.markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) /
                product.markets.length
            )
            : product.today;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            {/* Top Summary */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="text-6xl">{product.image}</div>
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            {product.nameBn}
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            দেশের বিভিন্ন বাজারের আজকের খুচরা দামের বিস্তারিত তালিকা
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-3">
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                {product.categoryIcon} {product.categoryNameBn}
                            </span>
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                                {formatUnitBn(product.unit)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="text-left sm:text-right">
                    <span className="text-xs text-gray-400 block">আজকের গড় দাম</span>
                    <span className="text-3xl font-bold text-green-700">
                        {toBanglaNumber(product.today)} টাকা
                    </span>
                </div>
            </div>

            {/* Price Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                    <span className="text-sm text-green-700 font-medium">সর্বনিম্ন দাম</span>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {toBanglaNumber(lowestPrice)} টাকা
                    </p>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <span className="text-sm text-blue-700 font-medium">গড় দাম</span>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {toBanglaNumber(avgPrice)} টাকা
                    </p>
                </div>

                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                    <span className="text-sm text-red-700 font-medium">সর্বোচ্চ দাম</span>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {toBanglaNumber(highestPrice)} টাকা
                    </p>
                </div>
            </div>

            {/* বাজারভিত্তিক আজকের দাম */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800">বাজারভিত্তিক আজকের দাম</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                                <th className="py-3 px-6">বাজারের নাম</th>
                                <th className="py-3 px-6">বিভাগ</th>
                                <th className="py-3 px-6">সর্বনিম্ন</th>
                                <th className="py-3 px-6">সর্বোচ্চ</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {product.markets.map((m, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                    <td className="py-3 px-6 font-medium text-gray-800">{m.market}</td>
                                    <td className="py-3 px-6 text-gray-600">{m.division}</td>
                                    <td className="py-3 px-6 text-green-700 font-semibold">
                                        {toBanglaNumber(m.min)} টাকা
                                    </td>
                                    <td className="py-3 px-6 text-red-600 font-semibold">
                                        {toBanglaNumber(m.max)} টাকা
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}