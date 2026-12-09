"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Category } from "@/types";
import { getBanglaDate } from "@/lib/utils";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar({ categories }: { categories: Category[] }) {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = useSession();

    const handleSignOut = async () => {
        await signOut();
        toast.success("সফলভাবে সাইন আউট হয়েছে!");
        router.push("/");
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                {/* বাম পাশে লোগো ও বাংলা তারিখ */}
                <Link href="/" className="flex flex-col">
                    <span className="text-xl font-bold text-green-700">🛒 বাজার দর</span>
                    <span className="text-xs text-gray-500">{getBanglaDate()}</span>
                </Link>

                {/* ডান পাশে Auth বাটন */}
                <div className="flex items-center gap-2">
                    {session?.user ? (
                        <>
                            <Link
                                href="/profile"
                                className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                            >
                                {session.user.name || "প্রোফাইল"}
                            </Link>
                            <button
                                onClick={handleSignOut}
                                className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
                            >
                                সাইন আউট
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/signin"
                                className="px-3 py-1.5 text-sm font-medium text-green-700 border border-green-600 rounded-lg hover:bg-green-50"
                            >
                                সাইন ইন
                            </Link>
                            <Link
                                href="/signup"
                                className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
                            >
                                সাইন আপ
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* ক্যাটাগরি নেভিগেশন লিংক */}
            <nav className="bg-gray-50 border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-2 overflow-x-auto">
                    <Link
                        href="/"
                        className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${pathname === "/"
                                ? "bg-green-600 text-white font-medium"
                                : "text-gray-700 hover:bg-gray-200"
                            }`}
                    >
                        সব পণ্য
                    </Link>
                    {categories.map((cat) => {
                        const href = `/category/${cat.slug}`;
                        const isActive = pathname === href;
                        return (
                            <Link
                                key={cat.id}
                                href={href}
                                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap flex items-center gap-1 ${isActive
                                        ? "bg-green-600 text-white font-medium"
                                        : "text-gray-700 hover:bg-gray-200"
                                    }`}
                            >
                                <span>{cat.icon}</span>
                                <span>{cat.nameBn}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </header>
    );
}