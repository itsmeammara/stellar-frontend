'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const PORTAL_IMAGE_URL =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85';

type PortalTab = 'login' | 'inquiry';

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  property?: string;
  message?: string;
}

export default function PortalPage() {
  const [activeTab, setActiveTab] = useState<PortalTab>('login');
  const [submittedType, setSubmittedType] = useState<PortalTab | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [property, setProperty] = useState('One Soho Square');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const switchTab = (tab: PortalTab) => {
    setActiveTab(tab);
    setSubmittedType(null);
    setErrors({});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (activeTab === 'login') {
      if (password.trim().length < 6) {
        nextErrors.password = 'Password must be at least 6 characters.';
      }
    } else {
      if (name.trim().length < 2) {
        nextErrors.name = 'Please enter your full name.';
      }
      if (message.trim().length < 10) {
        nextErrors.message = 'Please enter a short inquiry (at least 10 characters).';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedType(activeTab);
  };

  return (
    <div className="bg-white text-[#111111]">
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-28 md:px-12 md:pt-36">
        <Reveal delay={0.04}>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-[#0022FF]">
            Client &amp; Resident Access
          </p>
        </Reveal>
        <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.06] tracking-tight text-[#111111] sm:text-6xl">
          <WaveBlock delay={0.05}>
            <WaveWords text="Stellar" />
            <WaveWords text="Portal" className="italic text-[#0022FF]" />
            <WaveWords text="& Leasing Desk" />
          </WaveBlock>
        </h1>

        <div className="mt-12 inline-flex rounded-full border border-black/10 bg-[#f8f8f8] p-1">
          <button
            type="button"
            onClick={() => switchTab('login')}
            className={`rounded-full px-6 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
              activeTab === 'login'
                ? 'bg-[#0022FF] text-white'
                : 'text-zinc-600 hover:text-[#0022FF]'
            }`}
          >
            Resident Login
          </button>
          <button
            type="button"
            onClick={() => switchTab('inquiry')}
            className={`rounded-full px-6 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
              activeTab === 'inquiry'
                ? 'bg-[#0022FF] text-white'
                : 'text-zinc-600 hover:text-[#0022FF]'
            }`}
          >
            Leasing Inquiry
          </button>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          <div className="border border-black/10 bg-[#f8f8f8] p-8 sm:p-12 lg:col-span-7">
          {submittedType ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0022FF] p-8 text-white sm:p-12"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/75">
                {submittedType === 'login'
                  ? 'Portal Session Ready'
                  : 'Inquiry Received'}
              </p>
              <h2 className="mt-4 font-serif text-3xl font-light sm:text-4xl">
                {submittedType === 'login'
                  ? 'Welcome back to Stellar Resident Services.'
                  : `Thank you, ${name}. Our NYC leasing team will respond shortly.`}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85">
                {submittedType === 'login'
                  ? `Verification sent to ${email}. Your building dashboard and lease documents are ready.`
                  : `We have logged your interest in ${property} and sent a confirmation to ${email}.`}
              </p>
              <button
                type="button"
                onClick={() => setSubmittedType(null)}
                className="mt-8 rounded-full bg-white px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#0022FF] transition-colors hover:bg-zinc-100"
              >
                {submittedType === 'login'
                  ? 'Sign in with another account'
                  : 'Send another inquiry'}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {activeTab === 'inquiry' && (
                <div>
                  <label
                    htmlFor="portal-name"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                  >
                    Full Name
                  </label>
                  <input
                    id="portal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0022FF]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="portal-email"
                  className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                >
                  Email Address
                </label>
                <input
                  id="portal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="resident@stellarnyc.com"
                  className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0022FF]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {activeTab === 'login' ? (
                <div>
                  <label
                    htmlFor="portal-password"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                  >
                    Password
                  </label>
                  <input
                    id="portal-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0022FF]"
                  />
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="portal-property"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Property of Interest
                    </label>
                    <select
                      id="portal-property"
                      value={property}
                      onChange={(e) => setProperty(e.target.value)}
                      className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0022FF]"
                    >
                      <option value="One Soho Square">One Soho Square</option>
                      <option value="The Paris on the Upper West Side">
                        The Paris on the Upper West Side
                      </option>
                      <option value="220 Riverside Boulevard">
                        220 Riverside Boulevard
                      </option>
                      <option value="156 William Street">
                        156 William Street
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="portal-message"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Message
                    </label>
                    <textarea
                      id="portal-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your preferred move-in date or space requirements..."
                      className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0022FF]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </>
              )}

              <button
                type="submit"
                className="inline-flex items-center rounded-full bg-[#0022FF] px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#001acc]"
              >
                {activeTab === 'login'
                  ? 'Sign In to Portal →'
                  : 'Submit Leasing Inquiry →'}
              </button>
            </form>
          )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-black/10 bg-zinc-100 lg:col-span-5"
          >
            <Image
              src={PORTAL_IMAGE_URL}
              alt="Stellar residential lobby interior"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
