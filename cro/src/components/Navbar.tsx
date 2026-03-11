import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Scissors } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F7F4EF]/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#B7C4B0] rounded-full flex items-center justify-center group-hover:bg-[#F6D6D6] transition-colors duration-300">
              <Scissors size={16} className="text-[#3A2F2F] rotate-45" />
            </div>
            <span className="font-serif text-xl font-bold text-[#3A2F2F] tracking-tight">Hiro's Crochet</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => {
              const active = isActive(link.to);
              const baseClass = `text-sm font-medium tracking-wide transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-[#B7C4B0] after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${active ? 'text-[#3A2F2F] after:scale-x-100' : 'text-[#3A2F2F]/70 hover:text-[#3A2F2F]'}`;
              return link.newTab ? (
                <a key={link.to} href={link.to} target="_blank" rel="noopener noreferrer" className={baseClass}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.to} to={link.to} className={baseClass}>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-2 rounded-full hover:bg-[#E9E1D8] transition-colors duration-200">
              <ShoppingCart size={22} className="text-[#3A2F2F]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F6D6D6] text-[#3A2F2F] text-xs font-bold rounded-full flex items-center justify-center border border-[#3A2F2F]/10">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 rounded-full hover:bg-[#E9E1D8] transition-colors duration-200" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={22} className="text-[#3A2F2F]" /> : <Menu size={22} className="text-[#3A2F2F]" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} bg-[#F7F4EF]/95 backdrop-blur-md border-t border-[#E9E1D8]`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map(link => {
            const active = isActive(link.to);
            const cls = `text-sm font-medium py-1 transition-colors duration-200 ${active ? 'text-[#3A2F2F] font-semibold' : 'text-[#3A2F2F]/70'}`;
            return link.newTab ? (
              <a key={link.to} href={link.to} target="_blank" rel="noopener noreferrer" className={cls}>
                {link.label}
              </a>
            ) : (
              <Link key={link.to} to={link.to} className={cls}>
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
