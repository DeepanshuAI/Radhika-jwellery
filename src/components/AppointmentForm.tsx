'use client';

import { useState, type FormEvent } from 'react';

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-12 text-center" role="status" aria-live="polite">
        <h3 className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-obsidian)] mb-2">Thank You</h3>
        <p className="text-[var(--color-muted)] font-light">Our concierge will contact you shortly to confirm your appointment.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6">
        <label className="sr-only" htmlFor="home-appointment-name">Full name</label>
        <input id="home-appointment-name" name="name" autoComplete="name" type="text" required placeholder="Full Name" className="w-full bg-transparent border-b border-[var(--color-border)] py-3 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors placeholder:text-[var(--color-muted)] font-light" />
        <label className="sr-only" htmlFor="home-appointment-phone">Phone number</label>
        <input id="home-appointment-phone" name="phone" autoComplete="tel" type="tel" required placeholder="Phone Number" className="w-full bg-transparent border-b border-[var(--color-border)] py-3 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors placeholder:text-[var(--color-muted)] font-light" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="sr-only" htmlFor="home-appointment-date">Preferred date</label>
            <input id="home-appointment-date" name="date" type="date" className="w-full bg-transparent border-b border-[var(--color-border)] py-3 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors font-light appearance-none" />
          </div>
          <div>
            <label className="sr-only" htmlFor="home-appointment-time">Preferred time</label>
            <input id="home-appointment-time" name="time" type="time" className="w-full bg-transparent border-b border-[var(--color-border)] py-3 text-base md:text-sm text-[var(--color-obsidian)] focus:border-[var(--color-obsidian)] outline-none transition-colors font-light appearance-none" />
          </div>
        </div>
      </div>
      <button type="submit" className="w-full btn btn-primary text-xs tracking-[0.1em]">
        Submit Request
      </button>
    </form>
  );
}
