import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/feedback';
import { CONTACT } from '../data/contact';
import BrandMarquee from '../components/BrandMarquee';
import SectionFooter from '../components/SectionFooter';

export default function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please share your feedback.';
    if (rating === 0) nextErrors.rating = 'Please select a rating.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate() || !CONTACT.email) return;

    const subject = encodeURIComponent('CINQCLUB feedback');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nRating: ${rating}/5\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="feedback" className="w-full overflow-hidden">
      <BrandMarquee theme="cream" />
      <div
        data-nav-theme="cream"
        className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8F001B]">
              05 — Reviews and feedback
            </p>
            <h2 className="mt-4 font-condensed text-[64px] sm:text-[96px] lg:text-[120px] leading-[0.86] uppercase">
              Share your
              <br />
              experience.
            </h2>
          </motion.div>

          {REVIEWS.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {REVIEWS.map((review, index) => (
                <motion.article
                  key={`${review.name}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="min-h-64 border border-[#191919]/20 bg-[#D8D0B8]/45 p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-[#8F001B]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={16}
                          fill={starIndex < review.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <p className="mt-5 font-mono text-sm leading-relaxed">
                      “{review.message}”
                    </p>
                  </div>
                  <p className="mt-8 font-condensed text-xl uppercase">
                    {review.name}
                  </p>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-[#191919]/20 bg-[#D8D0B8]/35 p-6 sm:p-8">
              <p className="font-mono text-sm leading-relaxed text-[#191919]/70">
                Verified reviews and feedback will appear here when CINQCLUB receives
                and approves submissions. No fictional testimonials are displayed.
              </p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mt-12 max-w-3xl bg-[#191919] text-[#F0EBD5] p-6 sm:p-8 border border-[#191919]"
          >
            <h3 className="font-condensed text-4xl sm:text-5xl uppercase">
              Leave feedback
            </h3>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <p className="font-mono text-xs text-[#D8D0B8]">Rating</p>
                <div
                  className="mt-2 flex gap-2"
                  onMouseLeave={() => setHoveredRating(0)}
                  aria-label="Select feedback rating"
                >
                  {Array.from({ length: 5 }).map((_, index) => {
                    const starValue = index + 1;
                    const isFilled = starValue <= (hoveredRating || rating);
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        onMouseEnter={() => setHoveredRating(starValue)}
                        aria-label={`${starValue} out of 5 stars`}
                        aria-pressed={rating === starValue}
                        className="cursor-pointer text-[#D8D0B8] hover:text-[#F0EBD5]"
                      >
                        <Star size={24} fill={isFilled ? 'currentColor' : 'none'} />
                      </button>
                    );
                  })}
                </div>
                {errors.rating && (
                  <p className="mt-1 font-mono text-xs text-[#F0EBD5]">{errors.rating}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`feedback-${field.key}`}
                      className="block font-mono text-xs text-[#D8D0B8] mb-1.5"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`feedback-${field.key}`}
                      type={field.type}
                      value={form[field.key]}
                      onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                      placeholder={field.placeholder}
                      className="w-full border border-[#F0EBD5]/25 bg-[#F0EBD5] text-[#191919] px-3.5 py-3 font-mono text-sm focus:outline-none focus:border-[#8F001B]"
                    />
                    {errors[field.key] && (
                      <p className="mt-1 font-mono text-xs text-[#F0EBD5]">
                        {errors[field.key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <label
                  htmlFor="feedback-message"
                  className="block font-mono text-xs text-[#D8D0B8] mb-1.5"
                >
                  Feedback
                </label>
                <textarea
                  id="feedback-message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Share your experience..."
                  className="w-full border border-[#F0EBD5]/25 bg-[#F0EBD5] text-[#191919] px-3.5 py-3 font-mono text-sm focus:outline-none focus:border-[#8F001B] resize-y"
                />
                {errors.message && (
                  <p className="mt-1 font-mono text-xs text-[#F0EBD5]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!CONTACT.email}
                className="bg-[#8F001B] text-[#F0EBD5] px-6 py-3 font-mono text-xs uppercase tracking-wider hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                Open email application →
              </button>
              {!CONTACT.email && (
                <p className="font-mono text-xs text-[#D8D0B8]/70">
                  Feedback submission will be available after the official CINQCLUB email is configured.
                </p>
              )}
            </form>
          </motion.div>
        </div>
        <SectionFooter
          leftLabel="05 — feedback"
          rightLabel="verified reviews · mailto submission"
          theme="cream"
        />
      </div>
    </section>
  );
}
