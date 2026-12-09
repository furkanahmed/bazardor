"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";

export default function ProfilePage() {
    const router = useRouter();
    const { data: session, isPending } = useSession();

    useEffect(() => {
        if (!isPending && !session?.user) {
            toast.error("প্রোফাইল দেখতে অনুগ্রহ করে সাইন ইন করুন!");
            router.replace("/signin");
        }
    }, [isPending, session, router]);

    if (isPending || !session?.user) {
        return (
            <div className="max-w-xl mx-auto px-4 py-12 animate-pulse">
                <div className="h-40 bg-gray-200 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto px-4 py-12">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6">
                <h1 className="text-2xl font-bold text-gray-800 border-b pb-4">
                    আমার প্রোফাইল
                </h1>

                <div className="space-y-3 text-gray-700">
                    <div>
                        <span className="text-sm text-gray-400 block">নাম</span>
                        <span className="text-lg font-semibold">{session.user.name}</span>
                    </div>
                    <div>
                        <span className="text-sm text-gray-400 block">ইমেইল</span>
                        <span className="text-lg font-medium">{session.user.email}</span>
                    </div>
                </div>

                <Link
                    href="/profile/update"
                    className="inline-block bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700"
                >
                    তথ্য আপডেট করুন
                </Link>
            </div>
        </div>
    );
}