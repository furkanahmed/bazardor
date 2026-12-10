"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession, signOut, updateUser } from "@/lib/auth-client";
import Link from "next/link";

export default function ProfilePage() {
    const router = useRouter();
    const { data: session, isPending } = useSession();
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isPending && !session?.user) {
            toast.error("প্রোফাইল দেখতে অনুগ্রহ করে সাইন ইন করুন!", { id: "auth-required" });
            router.replace("/signin");
        } else if (session?.user?.name) {
            setName(session.user.name);
        }
    }, [isPending, session, router]);

    const handleSignOut = async () => {
        await signOut();
        toast.success("সফলভাবে সাইন আউট হয়েছে!");
        router.push("/");
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            toast.error("নাম খালি রাখা যাবে না!");
            return;
        }

        setLoading(true);
        const { error } = await updateUser({ name: name.trim() });
        setLoading(false);

        if (error) {
            toast.error(error.message || "আপডেট করতে সমস্যা হয়েছে!");
            return;
        }

        toast.success("আপনার নাম সফলভাবে আপডেট হয়েছে!");
    };

    if (isPending || !session?.user) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-12 animate-pulse space-y-4">
                <div className="h-28 bg-gray-200 rounded-2xl" />
                <div className="h-44 bg-gray-200 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">আমার প্রোফাইল</h1>
                <p className="text-sm text-gray-500 mt-1">
                    আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
                </p>
            </div>

            {/* User Info Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    {session.user.image ? (
                        <img
                            src={session.user.image}
                            alt={session.user.name || "User"}
                            className="w-14 h-14 rounded-xl object-cover"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-xl bg-green-600 text-white flex items-center justify-center text-2xl font-bold">
                            {session.user.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                    )}

                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            {session.user.name}
                        </h2>
                        <p className="text-sm text-gray-500">{session.user.email}</p>
                    </div>
                </div>

                <button
                    onClick={handleSignOut}
                    className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
                >
                    ↩ সাইন আউট
                </button>
            </div>

            {/* Update Name Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">তথ্য</h2>
                    <p className="text-sm text-gray-500">আপনার নাম পরিবর্তন করতে চাইলে আপডেট করুন।</p>
                </div>
                <Link
                    href="/profile/update"
                    className="bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-800"
                >
                    তথ্য আপডেট করুন
                </Link>
            </div>
        </div>
    );
}