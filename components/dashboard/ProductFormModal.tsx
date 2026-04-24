// components/dashboard/ProductFormModal.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../lib/supabase";

interface ProductFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function ProductFormModal({ isOpen, onClose, onSuccess }: ProductFormModalProps) {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !price || !file) {
            alert("Harap isi semua kolom dan pilih gambar!");
            return;
        }

        setIsLoading(true);

        try {
            // 1. Cek siapa yang lagi login
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Sesi Anda telah habis. Silakan login ulang.");

            // 2. Upload Gambar ke folder dengan nama ID user tersebut
            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from("products")
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            // Ambil URL publiknya
            const { data: publicUrlData } = supabase.storage
                .from("products")
                .getPublicUrl(fileName);

            // 3. Simpan data ke Database dan tempelkan ID Pemiliknya
            const { error: dbError } = await supabase
                .from("products")
                .insert([
                    {
                        title: title,
                        price: parseInt(price),
                        image_url: publicUrlData.publicUrl,
                        user_id: user.id // <-- INI YANG BIKIN DATA NGGAK KETUKER
                    },
                ]);

            if (dbError) throw dbError;

            setTitle("");
            setPrice("");
            setFile(null);
            onSuccess();
            onClose();

        } catch (error: any) {
            console.error("Error proses simpan:", error);
            alert("Gagal menyimpan produk: " + error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
                    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="fixed inset-0 m-auto z-50 w-full max-w-lg h-fit max-h-[90vh] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-medium text-zinc-100">Tambah Produk Baru</h2>
                            <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label className="text-xs text-zinc-400 uppercase tracking-wider mb-1.5 block">Nama Produk / Karya</label>
                                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: Preset Lightroom" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all" />
                            </div>
                            <div>
                                <label className="text-xs text-zinc-400 uppercase tracking-wider mb-1.5 block">Harga (Rp)</label>
                                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all" />
                            </div>
                            <div>
                                <label className="text-xs text-zinc-400 uppercase tracking-wider mb-1.5 block">Gambar Produk</label>
                                <div className="relative w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-400 flex items-center justify-between hover:border-zinc-600 transition-all group overflow-hidden">
                                    <span className="truncate pr-4 text-sm">{file ? file.name : "Pilih gambar dari perangkat..."}</span>
                                    <div className="shrink-0 bg-zinc-800 text-zinc-200 px-3 py-1 rounded-lg text-xs font-medium group-hover:bg-zinc-700 transition-colors">Browse</div>
                                    <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={onClose} disabled={isLoading} className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 py-3 rounded-xl font-medium transition-colors">Batal</button>
                                <button type="submit" disabled={isLoading} className="flex-1 bg-zinc-100 hover:bg-white text-zinc-950 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 flex justify-center items-center gap-2">
                                    {isLoading ? "Mengunggah..." : "Simpan Produk"}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}