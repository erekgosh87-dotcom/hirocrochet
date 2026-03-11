import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalAmount, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F4EF] pt-24 flex flex-col items-center justify-center gap-6 px-4">
        <div className="w-20 h-20 bg-[#E9E1D8] rounded-full flex items-center justify-center">
          <ShoppingBag size={32} className="text-[#3A2F2F]/40" />
        </div>
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-[#3A2F2F] mb-2">Your cart is empty</h2>
          <p className="text-[#3A2F2F]/60 text-sm">Add some handmade crochet pieces to get started.</p>
        </div>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] px-6 py-3 rounded-2xl font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200">
          Browse Products <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[#3A2F2F]/60 hover:text-[#3A2F2F] transition-colors duration-200">
            <ArrowLeft size={16} />Continue Shopping
          </button>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3A2F2F] mb-8">
          Shopping Cart <span className="text-lg font-normal text-[#3A2F2F]/50 ml-3">({totalItems} items)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.product.id} className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E9E1D8]/50 flex gap-4 shadow-sm">
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <img src={item.product.image_url} alt={item.product.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-serif text-base font-semibold text-[#3A2F2F] leading-snug hover:text-[#B7C4B0] transition-colors">{item.product.name}</h3>
                    </Link>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-[#3A2F2F]/30 hover:text-red-400 transition-colors p-1 flex-shrink-0">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-[#3A2F2F]/50 mt-1 mb-3 line-clamp-2">{item.product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-[#E9E1D8] flex items-center justify-center hover:bg-[#D4CAC0] transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[#3A2F2F]">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, Math.min(item.product.stock, item.quantity + 1))} className="w-7 h-7 rounded-lg bg-[#E9E1D8] flex items-center justify-center hover:bg-[#D4CAC0] transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-bold text-[#3A2F2F]">₹{(item.product.price * item.quantity).toFixed(0)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-[#E9E1D8]/50 shadow-sm sticky top-24">
              <h2 className="font-serif text-lg font-bold text-[#3A2F2F] mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-[#3A2F2F]/70 truncate pr-2">{item.product.name} x{item.quantity}</span>
                    <span className="text-[#3A2F2F] font-medium flex-shrink-0">₹{(item.product.price * item.quantity).toFixed(0)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#E9E1D8] pt-4 mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#3A2F2F]/60">Subtotal</span>
                  <span className="text-[#3A2F2F]">₹{totalAmount.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#3A2F2F]/60">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#3A2F2F]/60">Payment</span>
                  <span className="text-[#3A2F2F]">Cash On Delivery</span>
                </div>
              </div>
              <div className="border-t border-[#E9E1D8] pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#3A2F2F]">Total</span>
                  <span className="font-bold text-xl text-[#3A2F2F]">₹{totalAmount.toFixed(0)}</span>
                </div>
              </div>
              <button onClick={() => navigate('/checkout')} className="w-full flex items-center justify-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] py-4 rounded-2xl font-semibold hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 group">
                Proceed to Checkout <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
