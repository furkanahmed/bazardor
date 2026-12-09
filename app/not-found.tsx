import Link from "next/link";

export default function NotFound() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
            <h1 className="text-6xl font-bold text-green-700">৪০৪</h1>
            <h2 className="text-2xl font-bold text-gray-800">
                দুঃখিত! পেজটি খুঁজে পাওয়া যায়নি
            </h2>
            <p className="text-gray-500">
                আপনি যে লিংকে প্রবেশ করতে চাইছেন তা সঠিক নয় অথবা সরিয়ে ফেলা হয়েছে।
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