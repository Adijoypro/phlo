// app/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center items-center px-6 overflow-hidden relative">

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(39,39,42,0.5),transparent_70%)]" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-zinc-100 rounded-xl rotate-12 shadow-[0_0_30px_rgba(255,255,255,0.2)]"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-medium tracking-tighter mb-6 bg-gradient-to-b from-zinc-100 to-zinc-500 bg-clip-text text-transparent leading-tight">
            The Shoppable Canvas <br className="hidden md:block" /> for Creators.
          </h1>

          <p className="text-zinc-400 text-lg md:text-xl mb-12 max-w-lg mx-auto leading-relaxed">
            Ubah link bio Anda menjadi galeri produk 3D yang laku keras.
            Terima pesanan langsung via WhatsApp tanpa potongan biaya.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-zinc-100 text-zinc-950 px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white transition-colors shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
              >
                Buat Kanvas Anda — Gratis
              </motion.button>
            </Link>

            <Link href="/adisa">
              <button className="text-zinc-500 hover:text-zinc-200 px-8 py-4 rounded-2xl font-medium text-lg transition-colors">
                Lihat Demo
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Footer Minimalist */}
      <footer className="absolute bottom-10 text-center w-full opacity-30 hover:opacity-100 transition-opacity duration-700">
        <p className="text-[10px] tracking-[0.4em] uppercase">Phlo. Build for Artists.</p>
      </footer>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-zinc-800/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-zinc-800/10 rounded-full blur-3xl" />
    </main>
  );
}