"use client";

import { useEffect, useState } from "react";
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
    const [banglaDate, setBanglaDate] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setBanglaDate(getBanglaDate());
    }, []);

    const handleSignOut = async () => {
        setMenuOpen(false);
        await signOut();
        toast.success("সফলভাবে সাইন আউট হয়েছে!");
        router.push("/");
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                {/* বাম পাশে লোগো ও বাংলা তারিখ */}
                <Link href="/" className="flex flex-col">
                    <span className="text-xl font-bold text-green-700">🛒 বাজার দর</span>
                    <span className="text-xs text-gray-500">{banglaDate}</span>
                </Link>

                {/* ডান পাশে Auth / User Menu */}
                <div className="relative">
                    {session?.user ? (
                        <>
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100"
                            >
                                {session.user.image ? (
                                    <img
                                        src={session.user.image}
                                        alt={session.user.name || "User"}
                                        className="w-8 h-8 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm">
                                        {session.user.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                )}
                                <span className="text-sm font-medium text-gray-800">
                                    {session.user.name}
                                </span>
                                <span className="text-xs text-gray-500">▾</span>
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-60 bg-white border border-gray-200 rounded-xl shadow-lg p-4 z-50 space-y-3">
                                    <div className="border-b border-gray-100 pb-3">
                                        <p className="font-semibold text-gray-900 text-sm">
                                            {session.user.name}
                                        </p>
                                        <p className="text-xs text-gray-500 truncate">
                                            {session.user.email}
                                        </p>
                                    </div>

                                    <Link
                                        href="/profile"
                                        onClick={() => setMenuOpen(false)}
                                        className="block text-sm text-gray-700 hover:text-green-700 py-1"
                                    >
                                        👤 আমার প্রোফাইল
                                    </Link>

                                    <button
                                        onClick={handleSignOut}
                                        className="w-full text-left text-sm text-red-600 hover:text-red-700 py-1"
                                    >
                                        ↩ সাইন আউট
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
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
                        </div>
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