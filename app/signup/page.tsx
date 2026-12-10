"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp, signIn } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function SignUpPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await signUp.email({
            name,
            email,
            password,
        });

        setLoading(false);

        if (error) {
            toast.error(error.message || "রেজিস্ট্রেশন ব্যর্থ হয়েছে!");
            return;
        }

        toast.success("অ্যাকাউন্ট তৈরি হয়েছে! এখন সাইন ইন করুন।");
        router.push("/signin");
    };

    const handleSocialLogin = async (provider: "google" | "github") => {
        await signIn.social({
            provider,
            callbackURL: "/",
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    সাইন আপ করুন
                </h1>

                <form onSubmit={handleSignUp} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            নাম
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="আপনার নাম লিখুন"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            ইমেইল
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="example@email.com"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            পাসওয়ার্ড
                        </label>
                        <input
                            type="password"
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50"
                    >
                        {loading ? "অপেক্ষা করুন..." : "রেজিস্টার করুন"}
                    </button>
                </form>

                <div className="my-6 flex items-center gap-3">
                    <hr className="flex-1 border-gray-200" />
                    <span className="text-sm text-gray-400">অথবা</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                <div className="space-y-3">
                    <button
                        type="button"
                        onClick={() => handleSocialLogin("google")}
                        className="w-full border border-gray-300 py-2.5 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                        <FcGoogle size={20} />
                        Google দিয়ে চালিয়ে যান
                    </button>

                    <button
                        type="button"
                        onClick={() => handleSocialLogin("github")}
                        className="w-full border border-gray-300 py-2.5 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                        <FaGithub size={20} />
                        GitHub দিয়ে চালিয়ে যান
                    </button>
                </div>
                <p className="text-center text-sm text-gray-600 mt-6">
                    আগে থেকেই অ্যাকাউন্ট আছে?{" "}
                    <Link href="/signin" className="text-green-600 font-medium hover:underline">
                        সাইন ইন করুন
                    </Link>
                </p>
            </div>
        </div>
    );
}