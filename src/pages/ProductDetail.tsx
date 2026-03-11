import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Zap, ArrowLeft, Minus, Plus, Package, Truck, Shield } from 'lucide-react';
import { Product } from '../lib/types';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Ensure the page always scrolls to the top when this component is mounted.
  useEffect(() => {
    // Reset scroll position to the top of the page when navigating to a product.
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  useEffect(() => {
    if (!id) return;
    supabase.from('products').select('*').eq('id', id).maybeSingle()
      .then(({ data }) => { setProduct(data); setLoading(false); });
  }, [id]);

  const handleQtyChange = (val: string) => {
    const n = parseInt(val);
    if (!isNaN(n) && n >= 1 && product && n <= product.stock) setQty(n);
  };

  const handleAddToCart = () => {
    if (!product) return;
    setAdding(true);
    addToCart(product, qty);
    setTimeout(() => setAdding(false), 800);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, qty);
    navigate('/checkout');
  };

  if (loading) return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#B7C4B0] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 flex flex-col items-center justify-center gap-4">
      <h2 className="font-serif text-2xl font-bold text-[#3A2F2F]">Product not found</h2>
      <Link to="/shop" className="text-[#B7C4B0] text-sm underline">Back to shop</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[#3A2F2F]/60 hover:text-[#3A2F2F] mb-8 transition-colors duration-200">
          <ArrowLeft size={16} />Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#E9E1D8]/50 to-[#F7F4EF]/50 rounded-3xl overflow-hidden">
              <img src={product.image_url} alt={product.name} onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`} />
            </div>
            {product.stock <= 20 && product.stock > 0 && (
              <div className="absolute top-4 left-4 bg-[#F6D6D6] text-[#3A2F2F] text-xs font-semibold px-3 py-1.5 rounded-full">Only {product.stock} left</div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-2">
              <Link to="/shop" className="text-xs text-[#B7C4B0] font-semibold tracking-widest uppercase hover:underline">Hiro's Crochet</Link>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3A2F2F] leading-tight mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-[#3A2F2F]">₹{product.price.toFixed(0)}</span>
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${product.stock > 0 ? 'bg-[#B7C4B0]/20 text-[#3A2F2F]' : 'bg-gray-100 text-gray-500'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
              </span>
            </div>
            <p className="text-[#3A2F2F]/70 leading-relaxed text-sm mb-8">{product.description}</p>

            {product.stock > 0 && (
              <>
                <div className="mb-6">
                  <label className="text-sm font-medium text-[#3A2F2F] mb-3 block">Quantity</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 rounded-xl bg-[#E9E1D8] flex items-center justify-center hover:bg-[#D4CAC0] transition-colors">
                      <Minus size={14} />
                    </button>
                    <input type="number" min={1} max={product.stock} value={qty} onChange={e => handleQtyChange(e.target.value)}
                      className="w-16 text-center border border-[#E9E1D8] rounded-xl py-2 text-sm font-semibold text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40" />
                    <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-10 h-10 rounded-xl bg-[#E9E1D8] flex items-center justify-center hover:bg-[#D4CAC0] transition-colors">
                      <Plus size={14} />
                    </button>
                    <span className="text-xs text-[#3A2F2F]/50">Max {product.stock}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <button onClick={handleAddToCart}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 border-2 ${adding ? 'bg-[#B7C4B0] text-white border-[#B7C4B0]' : 'bg-white border-[#3A2F2F]/20 text-[#3A2F2F] hover:bg-[#E9E1D8] hover:border-[#3A2F2F]/40'}`}>
                    <ShoppingCart size={16} />{adding ? 'Added to Cart!' : 'Add to Cart'}
                  </button>
                  <button onClick={handleBuyNow}
                    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm bg-[#3A2F2F] text-[#F7F4EF] hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200">
                    <Zap size={16} />Buy Now
                  </button>
                </div>
              </>
            )}

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E9E1D8]">
              {[{ icon: Package, label: 'Secure Packing' }, { icon: Truck, label: 'Pan India Shipping' }, { icon: Shield, label: 'Cash On Delivery' }].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-2">
                  <div className="w-9 h-9 bg-[#E9E1D8] rounded-xl flex items-center justify-center">
                    <Icon size={15} className="text-[#3A2F2F]" />
                  </div>
                  <span className="text-xs text-[#3A2F2F]/70">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
