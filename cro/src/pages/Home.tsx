import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Package, Truck, Heart, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../lib/types';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('products').select('*').order('created_at', { ascending: true }).limit(4)
      .then(({ data }) => { if (data) setProducts(data); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EF]">
      <section className="relative min-h-screen flex items-center overflow-hidden yarn-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7F4EF] via-[#F7F4EF]/95 to-[#E9E1D8]" />
        <div className="absolute top-20 right-0 w-1/2 h-full opacity-20 hidden lg:block">
          <div className="w-full h-full bg-[#B7C4B0] rounded-l-[120px]" />
        </div>
        <div className="absolute top-32 right-16 w-64 h-64 bg-[#F6D6D6]/30 rounded-full blur-3xl hidden lg:block" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#B7C4B0]/20 rounded-full blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F6D6D6]/60 text-[#3A2F2F] text-xs font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in">
              <Sparkles size={12} />Handmade With Love
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-[#3A2F2F] leading-tight mb-6 animate-fade-in-up">
              Hiro's<br /><span className="italic text-[#B7C4B0]">Crochet</span>
            </h1>
            <p className="text-[#3A2F2F]/70 text-lg leading-relaxed mb-10 max-w-md animate-fade-in-up delay-100">
              Handmade crochet creations crafted with love. Each piece is unique, made with premium yarn and thoughtful care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-200">
              <Link to="/shop" className="inline-flex items-center justify-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] px-8 py-4 rounded-2xl font-semibold hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-300 group">
                Shop Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link to="/shop" className="inline-flex items-center justify-center gap-2 bg-transparent text-[#3A2F2F] px-8 py-4 rounded-2xl font-semibold border-2 border-[#3A2F2F]/20 hover:border-[#B7C4B0] hover:bg-[#E9E1D8] transition-all duration-300">
                Explore Collection
              </Link>
            </div>
            <div className="flex items-center gap-8 mt-12 animate-fade-in-up delay-300">
              <div className="flex flex-col">
                <span className="font-bold text-2xl text-[#3A2F2F]">500+</span>
                <span className="text-xs text-[#3A2F2F]/60">Happy Customers</span>
              </div>
              <div className="w-px h-10 bg-[#E9E1D8]" />
              <div className="flex flex-col">
                <span className="font-bold text-2xl text-[#3A2F2F]">5</span>
                <span className="text-xs text-[#3A2F2F]/60">Unique Products</span>
              </div>
              <div className="w-px h-10 bg-[#E9E1D8]" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#B7C4B0" className="text-[#B7C4B0]" />)}
                </div>
                <span className="text-xs text-[#3A2F2F]/60">Rated 5 Stars</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-80 h-80 xl:w-96 xl:h-96">
              <div className="absolute inset-0 bg-[#F6D6D6]/40 rounded-full" />
              <div className="absolute inset-8 bg-[#E9E1D8]/60 rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="https://i.ibb.co/jvh283Lh/mr-torti-crochet.jpg" alt="Featured crochet" loading="lazy"
                  className="w-72 h-72 xl:w-80 xl:h-80 object-cover rounded-full shadow-2xl animate-scale-in transition-opacity duration-500" />
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 animate-fade-in delay-400">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#F6D6D6] rounded-lg flex items-center justify-center">
                    <Heart size={14} fill="#3A2F2F" className="text-[#3A2F2F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#3A2F2F]">Handmade</p>
                    <p className="text-xs text-[#3A2F2F]/60">With Love</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 animate-fade-in delay-500">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#B7C4B0]/30 rounded-lg flex items-center justify-center">
                    <Package size={14} className="text-[#3A2F2F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#3A2F2F]">COD Available</p>
                    <p className="text-xs text-[#3A2F2F]/60">Pan India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#3A2F2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, label: 'Handcrafted', sub: 'Made with love' },
              { icon: Package, label: 'Secure Packing', sub: 'Safe delivery' },
              { icon: Truck, label: 'Pan India Shipping', sub: 'Fast & reliable' },
              { icon: Star, label: 'Premium Quality', sub: 'Top grade yarn' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center text-center gap-3">
                <div className="w-10 h-10 bg-[#F6D6D6]/20 rounded-full flex items-center justify-center">
                  <Icon size={18} className="text-[#F6D6D6]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F7F4EF]">{label}</p>
                  <p className="text-xs text-[#F7F4EF]/50">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B7C4B0] mb-3">Our Collection</p>
            <h2 className="font-serif text-4xl font-bold text-[#3A2F2F] mb-4">Featured Creations</h2>
            <p className="text-[#3A2F2F]/60 max-w-md mx-auto text-sm leading-relaxed">Each piece is carefully handcrafted with premium yarn, designed to bring warmth and charm to your life.</p>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => <div key={i} className="bg-[#E9E1D8] rounded-2xl h-80 animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
          <div className="text-center mt-12">
            <Link to="/shop" className="inline-flex items-center gap-2 bg-[#F7F4EF] border-2 border-[#3A2F2F]/15 text-[#3A2F2F] px-8 py-3 rounded-2xl font-semibold hover:bg-[#E9E1D8] transition-all duration-200 group">
              View All Products <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#E9E1D8]/50 yarn-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#B7C4B0" className="text-[#B7C4B0]" />)}
          </div>
          <blockquote className="font-serif text-2xl sm:text-3xl italic text-[#3A2F2F] leading-relaxed mb-8">
            "Every stitch tells a story. Every creation carries a piece of my heart."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-[#B7C4B0] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <div className="text-left">
              <p className="font-semibold text-[#3A2F2F] text-sm">Hiro</p>
              <p className="text-xs text-[#3A2F2F]/60">Founder & Crafter</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#3A2F2F] rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#B7C4B0]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F6D6D6]/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B7C4B0] mb-4">Start Shopping</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F7F4EF] mb-4">Find Your Perfect Crochet Piece</h2>
              <p className="text-[#F7F4EF]/60 text-sm mb-8 max-w-md mx-auto">Browse our complete collection of handmade crochet creations. Each piece ships anywhere in India.</p>
              <Link to="/shop" className="inline-flex items-center gap-2 bg-[#F6D6D6] text-[#3A2F2F] px-8 py-4 rounded-2xl font-semibold hover:bg-[#B7C4B0] transition-colors duration-300 group">
                Shop the Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
