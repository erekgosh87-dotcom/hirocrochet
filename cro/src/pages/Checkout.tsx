import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Truck, Shield, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';
import { CheckoutForm } from '../lib/types';

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Chandigarh','Puducherry','Jammu & Kashmir','Ladakh',
];

const initialForm: CheckoutForm = {
  full_name:'', mobile:'', email:'', address:'', landmark:'', city:'', state:'', pincode:''
};

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [errors, setErrors] = useState<Partial<CheckoutForm>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Partial<CheckoutForm> = {};
    if (!form.full_name.trim()) e.full_name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter valid email';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state) e.state = 'State is required';
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    setLoading(true);
    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({ ...form, total_amount: totalAmount, payment_method: 'COD', status: 'pending' })
        .select()
        .single();
      if (orderError || !order) throw orderError;

      const { error: itemsError } = await supabase.from('order_items').insert(
        items.map(item => ({
          order_id: order.id,
          product_id: item.product.id,
          product_name: item.product.name,
          product_image: item.product.image_url,
          quantity: item.quantity,
          unit_price: item.product.price,
        }))
      );
      if (itemsError) throw itemsError;

      clearCart();
      navigate('/order-success', { state: { orderId: order.id, name: form.full_name } });
    } catch (err: any) {
      // Log the error for debugging and show the error message to the user.  Many Supabase errors
      // include a message property; fall back to a generic message if not available.
      console.error('Failed to place order:', err);
      const message = err?.message ?? 'Please try again.';
      alert(`Failed to place order: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ name, label, type = 'text', placeholder, required = true }: {
    name: keyof CheckoutForm; label: string; type?: string; placeholder?: string; required?: boolean;
  }) => (
    <div>
      <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        value={form[name]}
        inputMode={type === 'tel' ? 'tel' : 'text'}
        onChange={e => {
          setForm(f => ({ ...f, [name]: e.target.value }));
          if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
        }}
        // Scroll the field into view on focus rather than blur to avoid closing the keyboard on mobile devices.
        onFocus={e => {
          setTimeout(() => {
            e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }}
        placeholder={placeholder}
        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 transition-all ${errors[name] ? 'border-red-300' : 'border-[#E9E1D8] focus:border-[#B7C4B0]'}`}
      />
      {errors[name] && <p className="text-xs text-red-400 mt-1">{errors[name]}</p>}
    </div>
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F4EF] pt-24 flex flex-col items-center justify-center gap-4">
        <h2 className="font-serif text-2xl font-bold text-[#3A2F2F]">Your cart is empty</h2>
        <Link to="/shop" className="text-[#B7C4B0] underline text-sm">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[#3A2F2F]/60 hover:text-[#3A2F2F] mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Cart
        </button>
        <h1 className="font-serif text-3xl font-bold text-[#3A2F2F] mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-[#E9E1D8]/50 shadow-sm">
                <h2 className="font-serif text-lg font-bold text-[#3A2F2F] mb-6 flex items-center gap-2">
                  <Truck size={18} className="text-[#B7C4B0]" />Shipping Details
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field name="full_name" label="Full Name" placeholder="Enter your full name" />
                  <Field name="mobile" label="Mobile Number" type="tel" placeholder="10-digit mobile number" />
                  <div className="sm:col-span-2"><Field name="email" label="Email Address" type="email" placeholder="your@email.com" /></div>
                  <div className="sm:col-span-2"><Field name="address" label="House / Street Address" placeholder="House no, street name, area" /></div>
                  <Field name="landmark" label="Landmark" placeholder="Near landmark (optional)" required={false} />
                  <Field name="city" label="City" placeholder="Your city" />
                  <div>
                    <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">State <span className="text-red-400">*</span></label>
                    <select value={form.state}
                      onChange={e => { setForm(f => ({ ...f, state: e.target.value })); if (errors.state) setErrors(er => ({ ...er, state: undefined })); }}
                      className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 transition-all cursor-pointer ${errors.state ? 'border-red-300' : 'border-[#E9E1D8] focus:border-[#B7C4B0]'}`}>
                      <option value="">Select State</option>
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <p className="text-xs text-red-400 mt-1">{errors.state}</p>}
                  </div>
                  <Field name="pincode" label="Pincode" placeholder="6-digit pincode" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#E9E1D8]/50 shadow-sm">
                <h2 className="font-serif text-lg font-bold text-[#3A2F2F] mb-4 flex items-center gap-2">
                  <Shield size={18} className="text-[#B7C4B0]" />Payment Method
                </h2>
                <div className="flex items-center gap-3 bg-[#F7F4EF] rounded-xl p-4 border-2 border-[#B7C4B0]/30">
                  <div className="w-4 h-4 rounded-full bg-[#B7C4B0] flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#3A2F2F]">Cash On Delivery</p>
                    <p className="text-xs text-[#3A2F2F]/60">Pay when your order arrives</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-[#E9E1D8]/50 shadow-sm sticky top-24">
                <h2 className="font-serif text-lg font-bold text-[#3A2F2F] mb-5">Your Order</h2>
                <div className="space-y-3 mb-5">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img src={item.product.image_url} alt={item.product.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#3A2F2F] truncate">{item.product.name}</p>
                        <p className="text-xs text-[#3A2F2F]/50">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#3A2F2F] flex-shrink-0">₹{(item.product.price * item.quantity).toFixed(0)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#E9E1D8] pt-4 space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-[#3A2F2F]/60">
                    <span>Subtotal</span><span>₹{totalAmount.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#3A2F2F]/60">
                    <span>Shipping</span><span className="text-green-600">Free</span>
                  </div>
                </div>
                <div className="border-t border-[#E9E1D8] pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#3A2F2F]">Total</span>
                    <span className="font-bold text-lg text-[#3A2F2F]">₹{totalAmount.toFixed(0)}</span>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] py-4 rounded-2xl font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed group">
                  {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Place Order <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" /></>}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
