import React, { useEffect, useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../lib/types';
import { supabase } from '../lib/supabase';

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc'>('default');

  useEffect(() => {
    supabase.from('products').select('*').order('created_at', { ascending: true })
      .then(({ data }) => { if (data) setProducts(data); setLoading(false); });
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, sortBy]);

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B7C4B0] mb-3">All Products</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#3A2F2F] mb-4">Our Collection</h1>
          <p className="text-[#3A2F2F]/60 max-w-md mx-auto text-sm leading-relaxed">Handcrafted crochet creations made with premium yarn and heartfelt attention to detail.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3A2F2F]/40" />
            <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3A2F2F]/40 hover:text-[#3A2F2F]">
                <X size={16} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-[#3A2F2F]/50" />
            <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="bg-white border border-[#E9E1D8] rounded-xl py-3 px-4 text-sm text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] cursor-pointer">
              <option value="default">Sort: Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[...Array(5)].map((_, i) => <div key={i} className="bg-[#E9E1D8] rounded-2xl h-80 animate-pulse" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-[#E9E1D8] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-[#3A2F2F]/40" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#3A2F2F] mb-2">No products found</h3>
            <p className="text-[#3A2F2F]/60 text-sm">Try a different search term or{' '}
              <button onClick={() => setSearch('')} className="text-[#B7C4B0] underline">clear the search</button>
            </p>
          </div>
        ) : (
          <>
            <p className="text-xs text-[#3A2F2F]/50 mb-6">Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {filtered.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
