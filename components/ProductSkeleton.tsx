export default function ProductSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="bg-white border border-gray-200 rounded-xl p-4 animate-pulse"
                >
                    <div className="w-12 h-12 bg-gray-200 rounded-lg mb-3" />
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
                    <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                        <div className="h-6 bg-gray-200 rounded w-1/3" />
                        <div className="h-6 bg-gray-200 rounded-full w-16" />
                    </div>
                </div>
            ))}
        </div>
    );
}