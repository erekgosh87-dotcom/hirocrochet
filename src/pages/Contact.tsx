import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B7C4B0] mb-3">Get In Touch</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#3A2F2F] mb-4">Contact Us</h1>
          <p className="text-[#3A2F2F]/60 text-sm max-w-md mx-auto leading-relaxed">Have a question about an order or want to request a custom piece? We'd love to hear from you.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-5">
            {[
              { icon: Mail, title: 'Email Us', value: 'hello@hiroscrochet.in', sub: 'We reply within 24 hours' },
              { icon: Phone, title: 'Call / WhatsApp', value: '+91 98765 43210', sub: 'Mon–Sat, 10am–7pm' },
              { icon: MapPin, title: 'Location', value: 'India', sub: 'Ships pan-India via courier' },
              { icon: Clock, title: 'Working Hours', value: 'Mon–Sat', sub: '10:00 AM – 7:00 PM IST' },
            ].map(({ icon: Icon, title, value, sub }) => (
              <div key={title} className="bg-white rounded-2xl p-5 border border-[#E9E1D8]/50 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F6D6D6]/50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[#3A2F2F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3A2F2F]/60 uppercase tracking-wide">{title}</p>
                  <p className="text-sm font-semibold text-[#3A2F2F] mt-0.5">{value}</p>
                  <p className="text-xs text-[#3A2F2F]/50 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E9E1D8]/50 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <MessageCircle size={20} className="text-[#B7C4B0]" />
                <h2 className="font-serif text-xl font-bold text-[#3A2F2F]">Send Us a Message</h2>
              </div>
              {sent && (
                <div className="mb-6 bg-[#B7C4B0]/20 border border-[#B7C4B0]/30 rounded-xl p-4">
                  <p className="text-sm text-[#3A2F2F] font-medium">Message sent! We'll get back to you soon.</p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Name <span className="text-red-400">*</span></label>
                    <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Email <span className="text-red-400">*</span></label>
                    <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Subject</label>
                  <input type="text" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="What's this about?"
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Message <span className="text-red-400">*</span></label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell us how we can help you..."
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all resize-none" />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] py-4 rounded-2xl font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200">
                  <Send size={16} />Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
