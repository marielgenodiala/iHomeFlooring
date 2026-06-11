'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    phone: '',
    suburb: '',
    floorType: '',
    area: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <>
      <section className="section wrap">
        <span className="eyebrow">Get in touch</span>
        <h1 className="font-display text-5xl font-bold mt-4">Let's talk about your floor.</h1>
        <p className="lead mt-6">
          Book a free in-home measure, ask a question or drop into one of our showrooms. We're here to help
          — no pressure, just honest advice.
        </p>
      </section>

      <section className="section wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-3xl font-bold mb-8">Send us a message.</h2>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fname" className="block text-sm font-bold mb-2">
                      First name
                    </label>
                    <input
                      id="fname"
                      type="text"
                      placeholder="Sarah"
                      required
                      value={formData.fname}
                      onChange={handleChange}
                      className="w-full border border-line px-4 py-2 rounded-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lname" className="block text-sm font-bold mb-2">
                      Last name
                    </label>
                    <input
                      id="lname"
                      type="text"
                      placeholder="Mitchell"
                      required
                      value={formData.lname}
                      onChange={handleChange}
                      className="w-full border border-line px-4 py-2 rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="sarah@email.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-line px-4 py-2 rounded-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="04xx xxx xxx"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-line px-4 py-2 rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="suburb" className="block text-sm font-bold mb-2">
                    Your suburb
                  </label>
                  <input
                    id="suburb"
                    type="text"
                    placeholder="e.g. Chatswood, Strathfield…"
                    value={formData.suburb}
                    onChange={handleChange}
                    className="w-full border border-line px-4 py-2 rounded-none"
                  />
                </div>

                <div>
                  <label htmlFor="floorType" className="block text-sm font-bold mb-2">
                    Interested in
                  </label>
                  <select
                    id="floorType"
                    value={formData.floorType}
                    onChange={handleChange}
                    className="w-full border border-line px-4 py-2 rounded-none"
                  >
                    <option value="">— Select a range —</option>
                    <option>Timber</option>
                    <option>Hybrid</option>
                    <option>Laminate</option>
                    <option>Bamboo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="area" className="block text-sm font-bold mb-2">
                    Approx. floor area
                  </label>
                  <select
                    id="area"
                    value={formData.area}
                    onChange={handleChange}
                    className="w-full border border-line px-4 py-2 rounded-none"
                  >
                    <option value="">— Select —</option>
                    <option>Under 40 m²</option>
                    <option>40 – 80 m²</option>
                    <option>80 – 150 m²</option>
                    <option>150 m² or more</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold mb-2">
                    Anything else
                  </label>
                  <textarea
                    id="message"
                    placeholder="Tell us about your project…"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border border-line px-4 py-2 rounded-none"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full" style={{ background: 'var(--ink)', color: 'white' }}>
                  Send enquiry →
                </button>

                <p className="text-sm text-muted">
                  We'll respond within one business day. For urgent enquiries call{' '}
                  <a href="tel:0297896686" className="font-bold text-ink">
                    02 9789 6686
                  </a>
                  .
                </p>
              </form>
            ) : (
              <div className="p-6 rounded-none" style={{ background: 'var(--cream)' }}>
                <h3 className="font-bold text-lg mb-2">Thanks — message received! ✓</h3>
                <p className="text-muted">
                  Henry or a team member will be in touch within one business day to arrange your free measure.
                </p>
              </div>
            )}
          </div>

          <div>
            <h3 className="font-display text-3xl font-bold mb-8">What happens next?</h3>
            <div className="space-y-8">
              {[
                { num: '01', title: 'We call you back', desc: 'Within one business day to discuss your project.' },
                { num: '02', title: 'Free in-home measure', desc: 'We come to you and assess the subfloor at no charge.' },
                { num: '03', title: 'Written quote', desc: 'Detailed, fixed-price quote — no hidden extras.' },
                { num: '04', title: 'We lay your floor', desc: 'Our craftsmen handle everything to perfection.' },
              ].map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="font-display text-2xl font-bold text-gold flex-shrink-0">{step.num}</div>
                  <div>
                    <h4 className="font-bold mb-1">{step.title}</h4>
                    <p className="text-sm text-muted">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 rounded-none" style={{ background: 'var(--cream)' }}>
              <h4 className="font-bold mb-4">Direct contact</h4>
              <a href="tel:0297896686" className="block text-lg font-bold text-ink mb-2">
                02 9789 6686
              </a>
              <a href="mailto:info@ihomeflooring.com.au" className="text-sm text-muted">
                info@ihomeflooring.com.au
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-cream">
        <div className="wrap">
          <span className="eyebrow">Come see us</span>
          <h2 className="font-display text-3xl font-bold mt-4 mb-12">Two Sydney showrooms.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Lane Cove Showroom', hours: 'Mon–Fri 9am–5pm · Sat 9am–4pm' },
              { name: 'Homebush West Showroom', hours: 'Mon–Fri 9am–5pm · Sat 9am–4pm' },
            ].map((shop) => (
              <div key={shop.name} className="p-6 rounded-none bg-paper border border-line">
                <h3 className="font-display text-xl font-bold mb-2">{shop.name}</h3>
                <p className="text-sm text-muted mb-4">{shop.hours}</p>
                <Link href="https://maps.google.com" className="text-ink font-bold text-sm">
                  Get directions →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: '01', label: 'Enquire' },
            { num: '02', label: 'Free measure' },
            { num: '03', label: 'Written quote' },
            { num: '04', label: 'Installation' },
          ].map((item) => (
            <div key={item.num}>
              <div className="font-display text-3xl font-bold text-gold">{item.num}</div>
              <div className="text-sm font-bold mt-2">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
