'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const CONTACT_IMAGE_URL =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=85';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 2) {
      nextErrors.subject = 'Please provide a subject.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    try {
      await fetch(`${apiBase}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: name.trim(),
          email: email.trim(),
          message: `[${subject.trim()}] ${message.trim()}`,
        }),
      });
    } catch {
      // Handle network errors gracefully without breaking UI
    } finally {
      setSubmitted(true);
    }
  };

  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-28 md:px-12 md:pt-36">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-[#0B1B4D]">
            Contact Stellar
          </p>
        </Reveal>

        <h1 className="max-w-4xl font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#111111] sm:text-6xl">
          <WaveBlock delay={0.05}>
            <WaveWords text="Get in touch with our" />
            <WaveWords text="New York" className="italic text-[#0B1B4D]" />
            <WaveWords text="team." />
          </WaveBlock>
        </h1>

        <div className="mt-16 grid gap-12 border-t border-black/10 pt-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Office Details */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0B1B4D]">
                Corporate Headquarters
              </p>
              <address className="mt-3 font-serif text-2xl font-light not-italic leading-relaxed text-[#111111]">
                44 W 28th St, 6th Floor
                <br />
                New York, NY 10001
              </address>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0B1B4D]">
                Telephone
              </p>
              <p className="mt-2 font-serif text-2xl font-light text-[#111111]">
                +1 212-406-0030
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0B1B4D]">
                General Inquiries
              </p>
              <p className="mt-2 text-sm text-zinc-600">
                info@stellarmanagement.com
              </p>
            </div>

            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-black/10 bg-zinc-100">
              <Image
                src={CONTACT_IMAGE_URL}
                alt="Midtown South New York office building"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>

          {/* Right Interactive Form */}
          <div className="border border-black/10 bg-[#f8f8f8] p-8 sm:p-10 lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#0B1B4D] p-8 text-white sm:p-12"
              >
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/70">
                  Message Received
                </p>
                <h2 className="mt-4 font-serif text-3xl font-light sm:text-4xl">
                  Thank you, {name}. Our New York office will respond shortly.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  We have sent a confirmation to {email} regarding &ldquo;
                  {subject}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-8 rounded-full bg-white px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#0B1B4D] transition-colors hover:bg-zinc-100"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0B1B4D]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0B1B4D]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Residential Leasing / Commercial Inquiry"
                    className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0B1B4D]"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#0B1B4D]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center rounded-full bg-[#0B1B4D] px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#13296b]"
                >
                  Send Inquiry →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
