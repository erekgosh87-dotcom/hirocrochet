import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap } from 'lucide-react';
import { Product } from '../lib/types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => setAdding(false), 800);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    navigate('/checkout');
  };

  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#E9E1D8]/50 flex flex-col h-full">
        <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-[#F7F4EF] to-[#E9E1D8]">
          <img src={product.image_url} alt={product.name} onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`}
            loading="lazy" />
          {product.stock <= 20 && product.stock > 0 && (
            <span className="absolute top-3 left-3 bg-[#F6D6D6] text-[#3A2F2F] text-xs font-semibold px-2.5 py-1 rounded-full">Only {product.stock} left</span>
          )}
          {product.stock === 0 && (
            <span className="absolute top-3 left-3 bg-gray-200 text-gray-600 text-xs font-semibold px-2.5 py-1 rounded-full">Out of Stock</span>
          )}
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-serif text-base font-semibold text-[#3A2F2F] leading-snug mb-1.5 group-hover:text-[#B7C4B0] transition-colors duration-200">{product.name}</h3>
          <p className="text-xs text-[#3A2F2F]/60 leading-relaxed mb-3 flex-1 line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-lg text-[#3A2F2F]">₹{product.price.toFixed(0)}</span>
            <span className="text-xs text-[#3A2F2F]/50">{product.stock} in stock</span>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border ${adding ? 'bg-[#B7C4B0] text-white border-[#B7C4B0]' : 'bg-white border-[#3A2F2F]/20 text-[#3A2F2F] hover:bg-[#E9E1D8] hover:border-[#3A2F2F]/40'} disabled:opacity-40 disabled:cursor-not-allowed`}>
              <ShoppingCart size={13} />
              {adding ? 'Added!' : 'Add to Cart'}
            </button>
            <button onClick={handleBuyNow} disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-[#3A2F2F] text-[#F7F4EF] hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed">
              <Zap size={13} />Buy Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
