// app/dashboard/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ProductFormModal from "../../components/dashboard/ProductFormModal";
import { supabase } from "../../lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Fungsi narik data (hanya milik user yang sedang login)
  const fetchProducts = async () => {
    setIsLoading(true);
    
    // Cek siapa yang login
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      // Kalau belum login, tendang balik ke halaman login
      router.push("/login");
      return;
    }

    setUserEmail(user.email || "Kreator");

    // Tarik data dengan FILTER user_id
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("user_id", user.id) // <-- FILTER AJAIBNYA DI SINI
      .order("created_at", { ascending: false });

    if (!error) {
      setProducts(data || []);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Yakin mau hapus produk ini?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("products").delete().eq("id", id);
    if (!error) fetchProducts();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-500/30">
      <nav className="border-b border-zinc-900 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-100 rounded-md"></div>
            <span className="font-semibold tracking-wide">Phlo.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400 max-w-[150px] truncate hidden sm:block">
              {userEmail}
            </span>
            <button 
              onClick={handleLogout}
              className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-3 py-1.5 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-medium tracking-tight mb-2">Katalog Produk</h1>
            <p className="text-zinc-400 text-sm">Kelola karya dan produk digital yang tampil di bio Anda.</p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-zinc-100 text-zinc-950 hover:bg-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Tambah Produk
          </button>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl overflow-hidden min-h-[200px]">
          {isLoading ? (
            <div className="p-8 text-center text-zinc-500 animate-pulse">Memuat data produk...</div>
          ) : products.length === 0 ? (
            <div className="p-8 text-center text-zinc-500">Belum ada produk. Silakan tambah baru.</div>
          ) : (
            products.map((product, index) => (
              <div key={product.id} className={`p-5 flex items-center justify-between hover:bg-zinc-800/30 transition-colors ${index !== products.length - 1 ? "border-b border-zinc-800/50" : ""}`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg overflow-hidden shrink-0">
                    <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-200 mb-1">{product.title}</h3>
                    <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
                      <span className="text-emerald-400/80">Rp {product.price.toLocaleString("id-ID")}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => handleDelete(product.id)} className="text-zinc-500 hover:text-red-500 p-2 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      <ProductFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSuccess={fetchProducts} />
    </div>
  );
}