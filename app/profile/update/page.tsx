"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { useSession, updateUser } from "@/lib/auth-client";

export default function UpdateProfilePage() {
    const router = useRouter();
    const { data: session, isPending } = useSession();
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isPending && !session?.user) {
            toast.error("অনুগ্রহ করে আগে সাইন ইন করুন!");
            router.replace("/signin");
        } else if (session?.user?.name) {
            setName(session.user.name);
        }
    }, [isPending, session, router]);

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
            toast.error(error.message || "তথ্য আপডেট করতে সমস্যা হয়েছে!");
            return;
        }

        toast.success("আপনার তথ্য সফলভাবে আপডেট হয়েছে!");
        router.push("/profile");
    };

    if (isPending || !session?.user) {
        return (
            <div className="max-w-xl mx-auto px-4 py-12 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto px-4 py-12">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6">
                <h1 className="text-2xl font-bold text-gray-800 border-b pb-4">
                    তথ্য আপডেট করুন
                </h1>

                <form onSubmit={handleUpdate} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            নাম
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="আপনার নতুন নাম লিখুন"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50"
                        >
                            {loading ? "আপডেট হচ্ছে..." : "Update Information"}
                        </button>
                        <Link
                            href="/profile"
                            className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            বাতিল
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}