import Link from "next/link";
import { Product } from "@/types";
import { toBanglaNumber, formatUnitBn } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
    const isUp = product.change.dir === "up";
    const isDown = product.change.dir === "down";

    const badgeClass = isUp
        ? "bg-green-100 text-green-700"
        : isDown
            ? "bg-red-100 text-red-700"
            : "bg-gray-100 text-gray-600";

    const arrow = isUp ? "▲" : isDown ? "▼" : "—";

    return (
        <Link
            href={`/product/${product.slug}`}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition flex flex-col justify-between"
        >
            <div>
                <div className="text-4xl mb-3">{product.image}</div>
                <h3 className="text-lg font-bold text-gray-800">{product.nameBn}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{formatUnitBn(product.unit)}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <div>
                    <span className="block text-xs text-gray-400">আজকের দাম</span>
                    <span className="text-lg font-bold text-gray-900">
                        {toBanglaNumber(product.today)} টাকা
                    </span>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${badgeClass}`}>
                    {arrow} {toBanglaNumber(product.change.pct)}%
                </span>
            </div>
        </Link>
    );
}