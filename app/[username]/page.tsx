// app/[username]/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation"; // <-- KITA PAKAI CARA BARU INI
import ProductCard, { Product } from "../../components/store/ProductCard";
import CheckoutDrawer from "../../components/store/CheckoutDrawer";
import { supabase } from "../../lib/supabase";

export default function CreatorCanvas() {
  const params = useParams(); // Ambil parameter dari URL
  const currentUsername = params.username as string;

  const [creator, setCreator] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [debugMsg, setDebugMsg] = useState(""); // <-- Buat nangkep pesan error
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchCanvasData = async () => {
      setIsLoading(true);

      if (!currentUsername) {
        setDebugMsg("Username dari URL tidak terbaca.");
        setIsLoading(false);
        return;
      }

      // 1. Cari Profil berdasarkan Username
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", currentUsername)
        .single();

      if (profileError) {
        console.error("Error dari Supabase:", profileError);
        setDebugMsg(`Supabase Error: ${profileError.message || profileError.details}`);
        setIsLoading(false);
        return;
      }

      if (!profileData) {
        setDebugMsg("Data profil tidak ditemukan di tabel profiles.");
        setIsLoading(false);
        return; 
      }

      // Masukkan data profil ke state
      setCreator({
        id: profileData.id,
        name: profileData.full_name || profileData.username,
        bio: profileData.bio || "Digital Artist & Creator.",
        avatar: profileData.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.username}`,
      });

      // 2. Tarik produk
      const { data: productsData } = await supabase
        .from("products")
        .select("*")
        .eq("user_id", profileData.id)
        .order("created_at", { ascending: false });

      if (productsData) {
        const formattedProducts: Product[] = productsData.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          imageUrl: item.image_url, 
        }));
        setProducts(formattedProducts);
      }
      setIsLoading(false);
    };

    fetchCanvasData();
  }, [currentUsername]);

  const handleOpenDrawer = (product: Product) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  if (isLoading) {
    return <main className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="w-8 h-8 bg-zinc-100 animate-spin rounded-md" /></main>;
  }

  // Tampilan 404 yang udah dimodif pakai Debugger
  if (!creator) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-medium mb-4">404</h1>
        <p className="text-zinc-400 mb-2">Kanvas tidak ditemukan.</p>
        {/* Teks merah ini bakal ngebongkar apa masalah aslinya */}
        <p className="text-red-400 text-xs mb-8 bg-red-400/10 p-3 rounded-lg max-w-md break-words font-mono">
          DEBUG: {debugMsg} | Target URL: {currentUsername}
        </p>
        <a href="/" className="bg-zinc-100 text-zinc-950 px-6 py-3 rounded-xl font-medium">Kembali ke Home</a>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-zinc-950 text-zinc-100 overflow-x-hidden selection:bg-zinc-500/30">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(39,39,42,0.4),transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-md mx-auto px-6 pt-16 pb-24">
        <section className="flex flex-col items-center text-center mb-12">
          <div className="relative w-24 h-24 mb-6 group">
            <div className="absolute inset-0 bg-zinc-100/10 rounded-full blur-xl group-hover:bg-zinc-100/20 transition-all duration-700" />
            <div className="relative w-full h-full rounded-full overflow-hidden border border-zinc-800 bg-zinc-900">
              <img src={creator.avatar} alt={creator.name} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>
          <h1 className="text-2xl font-medium tracking-tight mb-2 capitalize">{creator.name}</h1>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-[280px]">{creator.bio}</p>
        </section>

        <section className="flex flex-col gap-5">
          {products.length === 0 ? (
            <div className="text-center text-zinc-500 text-sm py-10">Kreator ini belum memajang karya.</div>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => handleOpenDrawer(product)} />
            ))
          )}
        </section>

        <footer className="mt-20 text-center">
          <p className="text-[10px] tracking-[0.2em] text-zinc-600 uppercase">Powered by Phlo</p>
        </footer>
      </div>

      <CheckoutDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} product={selectedProduct} />
    </main>
  );
}