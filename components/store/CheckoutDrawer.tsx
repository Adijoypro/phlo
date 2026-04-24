// components/store/CheckoutDrawer.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "./ProductCard";

interface CheckoutDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
}

export default function CheckoutDrawer({ isOpen, onClose, product }: CheckoutDrawerProps) {
    const [buyerName, setBuyerName] = useState("");
    const [notes, setNotes] = useState("");

    const handleWhatsAppCheckout = () => {
        if (!product) return;

        // Ganti nomor ini dengan nomor WA lu (format 62...)
        const waNumber = "6281234567890";
        const text = `Halo, saya mau order:\n\n*${product.title}*\nHarga: Rp ${product.price.toLocaleString("id-ID")}\n\nNama: ${buyerName || "Hamba Allah"}\nCatatan: ${notes || "-"}\n\nMohon info pembayarannya.`;

        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/${waNumber}?text=${encodedText}`, "_blank");
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && product && (
                <>
                    {/* Backdrop Blur Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Drawer Content */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-x-0 bottom-0 z-50 max-w-md mx-auto bg-zinc-900 border-t border-zinc-800 rounded-t-[2rem] p-6 pb-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
                    >
                        {/* Handle Bar (Garis kecil di atas drawer) */}
                        <div className="w-12 h-1.5 bg-zinc-700 rounded-full mx-auto mb-6 opacity-50" />

                        <div className="flex gap-4 items-center mb-6">
                            <img src={product.imageUrl} alt={product.title} className="w-16 h-16 rounded-xl object-cover border border-zinc-800" />
                            <div>
                                <h3 className="text-zinc-100 font-medium">{product.title}</h3>
                                <p className="text-emerald-400 font-mono text-sm">Rp {product.price.toLocaleString("id-ID")}</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div>
                                <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Nama Anda</label>
                                <input
                                    type="text"
                                    value={buyerName}
                                    onChange={(e) => setBuyerName(e.target.value)}
                                    placeholder="Opsional"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-zinc-500 uppercase tracking-wider mb-1 block">Catatan Tambahan</label>
                                <input
                                    type="text"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Misal: Email untuk pengiriman aset"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all"
                                />
                            </div>
                        </div>

                        {/* Tombol WhatsApp Glow */}
                        <button
                            onClick={handleWhatsAppCheckout}
                            className="w-full relative group"
                        >
                            <div className="absolute inset-0 bg-emerald-500 rounded-2xl blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
                            <div className="relative bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-emerald-400 w-full py-4 rounded-2xl font-medium tracking-wide flex justify-center items-center gap-2 transition-colors">
                                <span>Pesan via WhatsApp</span>
                            </div>
                        </button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}