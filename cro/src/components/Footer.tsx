import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Heart, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#3A2F2F] text-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#B7C4B0] rounded-full flex items-center justify-center">
                <Scissors size={16} className="text-[#3A2F2F] rotate-45" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">Hiro's Crochet</span>
            </div>
            <p className="text-[#F7F4EF]/70 text-sm leading-relaxed max-w-xs">
              Handmade crochet creations crafted with love. Each piece is unique, made with premium yarn and thoughtful detail.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase text-[#B7C4B0] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/shop', label: 'Shop' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
                { to: '/cart', label: 'Cart' },
                // Include link to admin panel. Use an anchor tag to open in a new tab so the customer-facing site stays accessible.
                { to: '/admin', label: 'Admin', newTab: true },
              ].map(link => (
                <li key={link.to}>
                  {link.newTab ? (
                    <a href={link.to} target="_blank" rel="noopener noreferrer" className="text-sm text-[#F7F4EF]/70 hover:text-[#F7F4EF] transition-colors duration-200">{link.label}</a>
                  ) : (
                    <Link to={link.to} className="text-sm text-[#F7F4EF]/70 hover:text-[#F7F4EF] transition-colors duration-200">{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase text-[#B7C4B0] mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-[#F7F4EF]/70"><Mail size={14} />hello@hiroscrochet.in</li>
              <li className="flex items-center gap-2 text-sm text-[#F7F4EF]/70"><Phone size={14} />+91 98765 43210</li>
              <li className="text-sm text-[#F7F4EF]/70 mt-2">Ships across India</li>
            </ul>
            <div className="mt-6 bg-[#F7F4EF]/10 rounded-xl p-4">
              <p className="text-xs text-[#F7F4EF]/60">Payment Method</p>
              <p className="text-sm font-medium mt-1">Cash On Delivery</p>
            </div>
          </div>
        </div>
        <div className="border-t border-[#F7F4EF]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#F7F4EF]/50">&copy; {new Date().getFullYear()} Hiro's Crochet. All rights reserved.</p>
          <p className="text-xs text-[#F7F4EF]/50 flex items-center gap-1">Made with <Heart size={12} className="text-[#F6D6D6]" fill="currentColor" /> Handmade With Love</p>
        </div>
      </div>
    </footer>
  );
}
