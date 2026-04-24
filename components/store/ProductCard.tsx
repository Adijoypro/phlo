// components/store/ProductCard.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

export interface Product {
    id: string;
    title: string;
    price: number;
    imageUrl: string;
}

export default function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
    const formatRupiah = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative w-full"
        >
            <motion.div
                onClick={onClick} // Ini trigger buat ngebuka laci WA
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative flex items-center bg-zinc-900/80 backdrop-blur-sm rounded-3xl p-4 border border-zinc-800/50 shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] cursor-pointer overflow-hidden"
            >
                {/* Gambar Produk */}
                <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-zinc-800">
                    <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 transition-all duration-500"
                    />
                </div>

                {/* Informasi Produk */}
                <div className="ml-5 flex flex-col flex-grow justify-center">
                    <h3 className="text-zinc-100 font-medium text-[17px] leading-tight mb-1">
                        {product.title}
                    </h3>
                    <p className="text-zinc-400 text-sm font-mono tracking-tight mb-3">
                        {formatRupiah(product.price)}
                    </p>

                    {/* Tombol Aksi Minimalis */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300 uppercase">
                        <span>Beli</span>
                        <svg
                            className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </div>
                </div>

                {/* Efek Garis Glow */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/0 group-hover:ring-white/10 transition-all duration-500 pointer-events-none" />
            </motion.div>
        </motion.div>
    );
}