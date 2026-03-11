import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scissors, Star, Package, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 yarn-pattern opacity-50" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B7C4B0] mb-4">Our Story</p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#3A2F2F] leading-tight mb-6">
            About<br /><span className="italic text-[#B7C4B0]">Hiro's Crochet</span>
          </h1>
          <p className="text-[#3A2F2F]/70 text-lg leading-relaxed max-w-2xl mx-auto">Every piece we create carries a story, a dream, and a whole lot of love. Welcome to Hiro's Crochet.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <div className="aspect-square max-w-sm mx-auto bg-gradient-to-br from-[#E9E1D8]/60 to-[#F7F4EF]/40 rounded-3xl overflow-hidden">
                  <img src="https://i.ibb.co/jvh283Lh/mr-torti-crochet.jpg" alt="Hiro's Crochet" loading="lazy"
                    className="w-full h-full object-cover transition-opacity duration-500" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-4 max-w-[160px]">
                  <p className="text-xs font-semibold text-[#3A2F2F]">Est. 2022</p>
                  <p className="text-xs text-[#3A2F2F]/60 mt-1">500+ happy customers across India</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#3A2F2F] mb-6">Handmade With Love, Delivered With Care</h2>
              <div className="space-y-4 text-[#3A2F2F]/70 text-sm leading-relaxed">
                <p>Hi, I'm Hiro! What started as a personal hobby during quiet afternoons has grown into something I'm truly proud of. Every stitch I make is an act of love — carefully chosen yarn, thoughtful patterns, and hours of dedicated crafting.</p>
                <p>At Hiro's Crochet, we believe in the beauty of handmade things. In a world of mass production, every piece we create is unique, personal, and made with the finest materials.</p>
                <p>From adorable crochet animals to beautiful home decorations, each piece is designed to bring warmth and joy into your life or the lives of the people you gift them to.</p>
              </div>
              <div className="mt-8">
                <Link to="/shop" className="inline-flex items-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] px-6 py-3 rounded-2xl font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 group">
                  Shop Our Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#3A2F2F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#F7F4EF] mb-3">Our Values</h2>
            <p className="text-[#F7F4EF]/60 text-sm">What makes Hiro's Crochet special</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Handmade with Love', desc: 'Every piece is crafted with genuine care and attention' },
              { icon: Scissors, title: 'Premium Yarn', desc: 'We use only soft, high-quality yarn for lasting beauty' },
              { icon: Star, title: 'Unique Designs', desc: 'Original patterns you won\'t find anywhere else' },
              { icon: Package, title: 'Safe Delivery', desc: 'Carefully packed to reach you in perfect condition' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-12 h-12 bg-[#F6D6D6]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={22} className="text-[#F6D6D6]" />
                </div>
                <h3 className="font-semibold text-[#F7F4EF] text-sm mb-2">{title}</h3>
                <p className="text-xs text-[#F7F4EF]/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
