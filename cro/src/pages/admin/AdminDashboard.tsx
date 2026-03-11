import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingBag, Users, IndianRupee, LogOut, RefreshCw, CreditCard as Edit2, Check, X, ChevronDown, ChevronUp, Scissors } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Product, OrderWithItems } from '../../lib/types';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

function StatCard({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E9E1D8]/50 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-[#3A2F2F]/50 uppercase tracking-wide">{label}</span>
        <div className="w-8 h-8 bg-[#F6D6D6]/50 rounded-lg flex items-center justify-center">
          <Icon size={15} className="text-[#3A2F2F]" />
        </div>
      </div>
      <p className="font-serif text-2xl font-bold text-[#3A2F2F]">{value}</p>
      {sub && <p className="text-xs text-[#3A2F2F]/50 mt-1">{sub}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ price: '', stock: '', image_url: '' });
  const [saving, setSaving] = useState(false);

  const adminUser = localStorage.getItem('hiros_admin_user') || 'Admin';
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [productsRes, ordersRes] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: true }),
      fetch(`${supabaseUrl}/functions/v1/admin-data?action=orders`, {
        headers: { Authorization: `Bearer ${supabaseAnonKey}` },
      }).then(r => r.json()),
    ]);
    if (productsRes.data) setProducts(productsRes.data);
    if (ordersRes.data) setOrders(ordersRes.data);
    setLoading(false);
  }, [supabaseUrl, supabaseAnonKey]);

  useEffect(() => {
    const token = localStorage.getItem('hiros_admin_token');
    if (!token) { navigate('/admin'); return; }
    fetchData();
  }, [navigate, fetchData]);

  const handleLogout = () => {
    localStorage.removeItem('hiros_admin_token');
    localStorage.removeItem('hiros_admin_user');
    navigate('/admin');
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product.id);
    setEditForm({ price: String(product.price), stock: String(product.stock), image_url: product.image_url });
  };

  const saveProduct = async (productId: string) => {
    setSaving(true);
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/admin-data?action=update_product`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${supabaseAnonKey}` },
        body: JSON.stringify({ id: productId, price: parseFloat(editForm.price), stock: parseInt(editForm.stock), image_url: editForm.image_url }),
      });
      const result = await res.json();
      if (result.data) { setProducts(prev => prev.map(p => p.id === productId ? result.data : p)); setEditingProduct(null); }
    } finally { setSaving(false); }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    const res = await fetch(`${supabaseUrl}/functions/v1/admin-data?action=update_order_status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${supabaseAnonKey}` },
      body: JSON.stringify({ id: orderId, status }),
    });
    const result = await res.json();
    if (result.data) setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total_amount, 0);
  const uniqueCustomers = new Set(orders.map(o => o.email)).size;

  const statusColor: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-orange-100 text-orange-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF]">
      <header className="bg-[#3A2F2F] text-[#F7F4EF] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#B7C4B0] rounded-lg flex items-center justify-center">
              <Scissors size={14} className="rotate-45" />
            </div>
            <span className="font-serif font-bold">Hiro's Crochet</span>
            <span className="text-[#F7F4EF]/40 text-sm ml-2">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#F7F4EF]/60 hidden sm:block">Welcome, {adminUser}</span>
            <button onClick={fetchData} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors" title="Refresh">
              <RefreshCw size={15} />
            </button>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
              <LogOut size={13} />Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-2xl font-bold text-[#3A2F2F]">Dashboard</h1>
          <p className="text-sm text-[#3A2F2F]/50 mt-1">Overview of your store</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#B7C4B0] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={ShoppingBag} label="Total Orders" value={orders.length} sub={`${orders.filter(o => o.status === 'pending').length} pending`} />
              <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${totalRevenue.toFixed(0)}`} sub="Excluding cancelled" />
              <StatCard icon={Users} label="Customers" value={uniqueCustomers} sub="Unique buyers" />
              <StatCard icon={Package} label="Products" value={products.length} sub="Active listings" />
            </div>

            <div className="flex gap-1 bg-[#E9E1D8]/60 rounded-xl p-1 mb-6 w-fit">
              {(['orders', 'products'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${activeTab === tab ? 'bg-white text-[#3A2F2F] shadow-sm' : 'text-[#3A2F2F]/60 hover:text-[#3A2F2F]'}`}>
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'orders' && (
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#E9E1D8]/50">
                    <ShoppingBag size={32} className="text-[#3A2F2F]/20 mx-auto mb-3" />
                    <p className="text-[#3A2F2F]/50 text-sm">No orders yet</p>
                  </div>
                ) : orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl border border-[#E9E1D8]/50 shadow-sm overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 sm:p-5 cursor-pointer"
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-semibold text-sm text-[#3A2F2F]">{order.full_name}</span>
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColor[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status}</span>
                        </div>
                        <p className="text-xs text-[#3A2F2F]/50">{order.email} · {order.mobile} · {order.city}, {order.state}</p>
                        <p className="text-xs text-[#3A2F2F]/40 mt-0.5 font-mono">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-[#3A2F2F]">₹{order.total_amount.toFixed(0)}</span>
                        <select value={order.status} onClick={e => e.stopPropagation()} onChange={e => updateOrderStatus(order.id, e.target.value)}
                          className="text-xs border border-[#E9E1D8] rounded-lg px-2 py-1.5 text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 cursor-pointer">
                          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {expandedOrder === order.id ? <ChevronUp size={16} className="text-[#3A2F2F]/40 flex-shrink-0" /> : <ChevronDown size={16} className="text-[#3A2F2F]/40 flex-shrink-0" />}
                      </div>
                    </div>
                    {expandedOrder === order.id && (
                      <div className="border-t border-[#E9E1D8]/50 px-4 sm:px-5 py-4 bg-[#F7F4EF]/50">
                        <div className="grid sm:grid-cols-2 gap-4 mb-4 text-xs text-[#3A2F2F]/70">
                          <div>
                            <p className="font-semibold text-[#3A2F2F] mb-1">Shipping Address</p>
                            <p>{order.address}</p>
                            {order.landmark && <p>Near: {order.landmark}</p>}
                            <p>{order.city}, {order.state} - {order.pincode}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-[#3A2F2F] mb-1">Order ID</p>
                            <p className="font-mono text-[10px] break-all">{order.id}</p>
                          </div>
                        </div>
                        {order.order_items?.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-[#3A2F2F] mb-2">Items Ordered</p>
                            <div className="space-y-2">
                              {order.order_items.map(item => (
                                <div key={item.id} className="flex items-center gap-3 bg-white rounded-xl p-3">
                                  <img src={item.product_image} alt={item.product_name} className="w-10 h-10 object-cover rounded-lg" />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-[#3A2F2F] truncate">{item.product_name}</p>
                                    <p className="text-xs text-[#3A2F2F]/50">Qty: {item.quantity} × ₹{item.unit_price}</p>
                                  </div>
                                  <span className="text-xs font-bold text-[#3A2F2F]">₹{(item.quantity * item.unit_price).toFixed(0)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'products' && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {products.map(product => (
                  <div key={product.id} className="bg-white rounded-2xl border border-[#E9E1D8]/50 shadow-sm overflow-hidden">
                    <div className="aspect-square bg-[#F7F4EF] overflow-hidden">
                      <img src={editingProduct === product.id ? editForm.image_url || product.image_url : product.image_url} alt={product.name}
                        className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = product.image_url; }} />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-sm font-semibold text-[#3A2F2F] mb-3 leading-snug">{product.name}</h3>
                      {editingProduct === product.id ? (
                        <div className="space-y-2">
                          <div>
                            <label className="text-xs text-[#3A2F2F]/60 mb-0.5 block">Price (₹)</label>
                            <input type="number" value={editForm.price} onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))}
                              className="w-full px-3 py-2 bg-[#F7F4EF] border border-[#E9E1D8] rounded-lg text-sm text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40" />
                          </div>
                          <div>
                            <label className="text-xs text-[#3A2F2F]/60 mb-0.5 block">Stock</label>
                            <input type="number" value={editForm.stock} onChange={e => setEditForm(f => ({ ...f, stock: e.target.value }))}
                              className="w-full px-3 py-2 bg-[#F7F4EF] border border-[#E9E1D8] rounded-lg text-sm text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40" />
                          </div>
                          <div>
                            <label className="text-xs text-[#3A2F2F]/60 mb-0.5 block">Image URL</label>
                            <input type="text" value={editForm.image_url} onChange={e => setEditForm(f => ({ ...f, image_url: e.target.value }))}
                              className="w-full px-3 py-2 bg-[#F7F4EF] border border-[#E9E1D8] rounded-lg text-xs text-[#3A2F2F] focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40" />
                          </div>
                          <div className="flex gap-2 pt-1">
                            <button onClick={() => saveProduct(product.id)} disabled={saving}
                              className="flex-1 flex items-center justify-center gap-1 py-2 bg-[#3A2F2F] text-white rounded-lg text-xs font-semibold hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-colors disabled:opacity-60">
                              <Check size={12} /> Save
                            </button>
                            <button onClick={() => setEditingProduct(null)}
                              className="flex-1 flex items-center justify-center gap-1 py-2 bg-[#E9E1D8] text-[#3A2F2F] rounded-lg text-xs font-semibold hover:bg-[#D4CAC0] transition-colors">
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-bold text-[#3A2F2F]">₹{product.price.toFixed(0)}</span>
                            <span className="text-xs text-[#3A2F2F]/50">{product.stock} in stock</span>
                          </div>
                          <button onClick={() => startEdit(product)}
                            className="w-full flex items-center justify-center gap-1.5 py-2 bg-[#F7F4EF] border border-[#E9E1D8] text-[#3A2F2F] rounded-lg text-xs font-semibold hover:bg-[#E9E1D8] transition-colors">
                            <Edit2 size={12} /> Edit Product
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
