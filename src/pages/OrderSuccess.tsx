import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CircleCheck as CheckCircle, Package, ArrowRight, Hop as Home } from 'lucide-react';

export default function OrderSuccess() {
  const location = useLocation();
  const { orderId, name } = (location.state as { orderId?: string; name?: string }) || {};
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20 flex items-center justify-center px-4">
      <div className={`w-full max-w-lg transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-[#E9E1D8]/50 text-center">
          <div className="w-20 h-20 bg-[#B7C4B0]/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-[#B7C4B0]" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#3A2F2F] mb-4">Order Placed Successfully!</h1>
          <div className="bg-[#F7F4EF] rounded-2xl p-5 mb-6">
            <p className="text-[#3A2F2F]/80 text-sm leading-relaxed">
              Thank you {name ? <strong>{name}</strong> : ''} for shopping at <strong>Hiro's Crochet</strong>! Your order has been placed successfully.
            </p>
          </div>
          {orderId && (
            <div className="bg-[#E9E1D8]/40 rounded-xl p-4 mb-6">
              <p className="text-xs text-[#3A2F2F]/50 mb-1">Order ID</p>
              <p className="text-xs font-mono text-[#3A2F2F] break-all">{orderId}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { icon: Package, title: 'Order Confirmed', sub: 'Processing your items' },
              { icon: Home, title: 'Cash On Delivery', sub: 'Pay when delivered' },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="bg-[#F7F4EF] rounded-xl p-4 flex items-start gap-3">
                <div className="w-8 h-8 bg-[#B7C4B0]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className="text-[#3A2F2F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3A2F2F]">{title}</p>
                  <p className="text-xs text-[#3A2F2F]/50">{sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#3A2F2F]/15 text-[#3A2F2F] font-semibold text-sm hover:bg-[#E9E1D8] transition-colors">
              Back to Home
            </Link>
            <Link to="/shop" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3A2F2F] text-[#F7F4EF] font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 group">
              Shop More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
