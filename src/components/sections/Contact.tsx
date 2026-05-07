'use client';
import { useState } from 'react';
import { Handshake, Mail, Globe } from 'lucide-react';

type FormState = {
  name: string;
  company: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.company.trim()) e.company = 'Wallet / Company is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) {
      e.email = 'Enter a valid email';
    }
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full bg-[#1A2540] border border-[#2A3554] rounded-md px-4 py-3 text-[#E8ECF5] placeholder:text-[#6B7894] focus:outline-none focus:border-[#F7931A] transition-colors text-sm';

  return (
    <section id="contact" className="bg-[#0B1220] py-24 relative overflow-hidden">
      {/* Decorative orange circle */}
      <div
        className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(247,147,26,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Let’s Build This Together
        </p>
        <h2
          className="font-bold text-[#E8ECF5] leading-[1.05] mb-6"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(2rem, 4vw, 3.25rem)',
          }}
        >
          Self-custody won’t win unless it’s also useful.
        </h2>
        <p className="text-[#B7C0D4] text-lg max-w-2xl mb-14">
          We’ve built the coordinator. You have the wallet and the users. Let’s put a liquid
          Bitcoin options market in their pockets, without taking their keys.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="border border-[#2A3554] rounded-md p-8 text-center">
                <p className="text-[#F7931A] font-semibold text-lg mb-2">Message received.</p>
                <p className="text-[#B7C0D4]">
                  We’ll be in touch. See you in Prague.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <input
                    className={inputClass}
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <input
                    className={inputClass}
                    placeholder="Wallet / Company"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                  {errors.company && (
                    <p className="text-red-400 text-xs mt-1">{errors.company}</p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <textarea
                    className={`${inputClass} resize-none`}
                    rows={5}
                    placeholder="Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F7931A] text-[#0B1220] font-semibold py-3 rounded-md hover:bg-[#e8841a] transition-colors disabled:opacity-60"
                >
                  {loading ? 'Sending…' : 'Talk to us'}
                </button>
              </form>
            )}
          </div>

          {/* Contact card */}
          <div className="space-y-6">
            <div className="flex items-start gap-5 border border-[#2A3554] rounded-md p-6 bg-[#1A2540]">
              <Handshake className="w-6 h-6 text-[#F7931A] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#E8ECF5] mb-1">Find me at BTC Prague</p>
                <p className="text-[#B7C0D4] text-sm">
                  Booth visits, side events, coffee, I’m here all week.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 border border-[#2A3554] rounded-md p-6 bg-[#1A2540]">
              <Mail className="w-6 h-6 text-[#F7931A] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#E8ECF5] mb-1">Email</p>
                <p className="text-[#B7C0D4] text-sm">hello@coldpay.dev</p>
              </div>
            </div>
            <div className="flex items-start gap-5 border border-[#2A3554] rounded-md p-6 bg-[#1A2540]">
              <Globe className="w-6 h-6 text-[#F7931A] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#E8ECF5] mb-1">Web</p>
                <p className="text-[#B7C0D4] text-sm">coldpay.dev</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
