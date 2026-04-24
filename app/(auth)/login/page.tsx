// app/(auth)/login/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../../lib/supabase";
import Link from "next/link";

export default function AuthPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");
        setIsLoading(true);

        try {
            if (isLogin) {
                // Proses Login
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;

                // Kalau sukses, lempar ke dashboard
                router.push("/dashboard");
            } else {
                // Proses Register (Sign Up)
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;

                // Langsung auto-login setelah register & lempar ke dashboard
                router.push("/dashboard");
            }
        } catch (error: any) {
            setErrorMsg(error.message || "Terjadi kesalahan. Silakan coba lagi.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(39,39,42,0.4),transparent_50%)]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Logo / Home Link */}
                <div className="flex justify-center mb-10">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-zinc-100 rounded-lg group-hover:rotate-12 transition-transform duration-300"></div>
                        <span className="font-bold tracking-wider">Phlo.</span>
                    </Link>
                </div>

                <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 shadow-2xl">
                    <h2 className="text-2xl font-medium mb-2 text-center">
                        {isLogin ? "Selamat Datang Kembali" : "Mulai Perjalanan Anda"}
                    </h2>
                    <p className="text-zinc-400 text-sm text-center mb-8">
                        {isLogin ? "Masuk untuk mengelola kanvas Anda." : "Buat akun untuk mulai menjual karya."}
                    </p>

                    <form onSubmit={handleAuth} className="space-y-5">
                        <div>
                            <label className="text-xs text-zinc-400 uppercase tracking-wider mb-2 block">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="nama@email.com"
                                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400 uppercase tracking-wider mb-2 block">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Minimal 6 karakter"
                                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all"
                            />
                        </div>

                        <AnimatePresence>
                            {errorMsg && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="text-red-400 text-sm bg-red-400/10 p-3 rounded-lg text-center"
                                >
                                    {errorMsg}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-zinc-100 hover:bg-white text-zinc-950 py-4 rounded-xl font-medium transition-colors disabled:opacity-50 mt-4 flex justify-center items-center gap-2"
                        >
                            {isLoading ? (
                                <svg className="animate-spin h-5 w-5 text-zinc-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            ) : (
                                isLogin ? "Masuk ke Dashboard" : "Buat Akun Gratis"
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                        >
                            {isLogin ? "Belum punya akun? Daftar di sini." : "Sudah punya akun? Masuk di sini."}
                        </button>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}