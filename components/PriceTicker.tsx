import { Product } from "@/types";
import { toBanglaNumber, formatUnitBn } from "@/lib/utils";

export default function PriceTicker({ products }: { products: Product[] }) {
    const items = [...products, ...products];

    return (
        <div className="bg-green-900 text-white py-2 overflow-hidden">
            <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
                {items.map((item, index) => {
                    const isUp = item.change.dir === "up";
                    const isDown = item.change.dir === "down";
                    const badgeColor = isUp
                        ? "text-green-300"
                        : isDown
                            ? "text-red-300"
                            : "text-gray-300";
                    const arrow = isUp ? "▲" : isDown ? "▼" : "—";

                    return (
                        <div key={`${item.id}-${index}`} className="flex items-center gap-2 text-sm">
                            <span>{item.image}</span>
                            <span className="font-medium">{item.nameBn}</span>
                            <span className="text-green-200">
                                {toBanglaNumber(item.today)} টাকা/{formatUnitBn(item.unit).replace("প্রতি ", "")}
                            </span>
                            <span className={badgeColor}>
                                {arrow} {toBanglaNumber(item.change.pct)}%
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}