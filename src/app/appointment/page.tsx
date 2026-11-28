'use client';

import { useState } from 'react';
import Image from 'next/image';
import { trackAppointmentSubmit } from '@/lib/analytics';



export default function AppointmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', date: '', time: '', jewelleryType: '', message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackAppointmentSubmit(formData.jewelleryType);
    setSubmitted(true);
  };

  return (
    <div className="bg-[var(--color-ivory)] min-h-screen pt-20 lg:pt-32 pb-24">
      <div className="max-w-[1600px] mx-auto px-0 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 lg:min-h-[80vh] items-stretch bg-[var(--color-surface)] shadow-sm">

          {/* LEFT: Brand Message & Image */}
          <div className="relative p-12 lg:p-24 flex flex-col justify-center overflow-hidden bg-[var(--color-charcoal)]">
            <div className="absolute inset-0">
              <Image
                src="/images/hero/hero-main.jpg"
                alt="Jewellery featured by Radhika Jewellery"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-obsidian)]/90 to-[var(--color-obsidian)]/40" />
            </div>

            <div className="relative z-10 text-white">
              <p
                className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-champagne)] mb-8"
              >
                Private Consultation
              </p>
              <h1
                className="font-[family-name:var(--font-display)] text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-8"
              >
                Your Jewellery.<br/>
                <span className="italic text-[var(--color-champagne-light)]">Your Moment.</span>
              </h1>
              <div
                className="space-y-6 text-white/80 font-light leading-relaxed max-w-md"
              >
                <p>
                  Contact Radhika Jewellery to ask about a consultation, explore the current collections or discuss a design.
                </p>
                <p>
                  The showroom address and current opening hours are listed on the store page. Please contact the team to confirm visit arrangements.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="p-10 lg:p-20 flex items-center justify-center bg-[var(--color-surface)]">
            <div className="w-full max-w-md">
              {submitted ? (
                <div
                  className="text-center py-12"
                >
                  <h2 className="font-[family-name:var(--font-display)] text-4xl text-[var(--color-obsidian)] mb-4">
                    Thank You
                  </h2>
                  <p className="text-[var(--color-muted)] font-light leading-relaxed">
                    Your request has been received. Our concierge will contact you shortly to confirm your appointment details.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="space-y-6">
                    <div>
                      <label className="sr-only" htmlFor="appointment-name">Full name</label>
                      <input
                        id="appointment-name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        required
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors placeholder:text-[var(--color-muted)] font-light"
                      />
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="appointment-phone">Phone number</label>
                      <input
                        id="appointment-phone"
                        name="phone"
                        autoComplete="tel"
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors placeholder:text-[var(--color-muted)] font-light"
                      />
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="appointment-email">Email address</label>
                      <input
                        id="appointment-email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        placeholder="Email Address (Optional)"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors placeholder:text-[var(--color-muted)] font-light"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      <div className="relative">
                        <label htmlFor="appointment-date" className="absolute -top-3 left-0 text-[10px] tracking-widest uppercase text-[var(--color-muted)]">Date</label>
                        <input
                          id="appointment-date"
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors font-light appearance-none"
                        />
                      </div>
                      <div className="relative">
                        <label htmlFor="appointment-time" className="absolute -top-3 left-0 text-[10px] tracking-widest uppercase text-[var(--color-muted)]">Time</label>
                        <input
                          id="appointment-time"
                          name="time"
                          type="time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors font-light appearance-none"
                        />
                      </div>
                    </div>

                    <div className="relative pt-4">
                      <label className="sr-only" htmlFor="appointment-subject">Subject of consultation</label>
                      <select
                        id="appointment-subject"
                        name="jewelleryType"
                        value={formData.jewelleryType}
                        onChange={(e) => setFormData({ ...formData, jewelleryType: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors appearance-none font-light"
                      >
                        <option value="" disabled>Subject of Consultation</option>
                        <option value="bridal">Bridal Trousseau</option>
                        <option value="gold">Signature Gold Collection</option>
                        <option value="diamond">Diamond Jewellery</option>
                        <option value="bespoke">Bespoke Design</option>
                        <option value="gift">Gifting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="sr-only" htmlFor="appointment-message">Message</label>
                      <textarea
                        id="appointment-message"
                        name="message"
                        rows={3}
                        placeholder="Please share any specific details or pieces you are interested in..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors resize-none placeholder:text-[var(--color-muted)] font-light"
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-[var(--color-obsidian)] text-white py-4 text-xs tracking-[0.15em] uppercase hover:bg-[var(--color-champagne-dark)] transition-colors duration-500">
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
