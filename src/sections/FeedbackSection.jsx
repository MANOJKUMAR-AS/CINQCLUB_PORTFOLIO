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

  const displayedRating = hoveredRating || rating;

  return (
    <section id="feedback" className="w-full overflow-x-clip">
      <BrandMarquee theme="cream" />
      <div
        data-nav-theme="cream"
        className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15"
      >
        <div
          className="mx-auto max-w-[1440px] py-16 sm:py-24 lg:py-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Heading + Verified Reviews / Honest Empty State */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8F001B]">
                04 — Reviews &amp; Feedback
              </p>
              <h2 className="mt-4 font-condensed text-[clamp(2.8rem,8vw,6.25rem)] leading-[0.88] uppercase">
                Share your
                <br />
                experience.
              </h2>

              {REVIEWS.length === 0 && (
                <div className="mt-8 border border-[#191919]/20 bg-[#D8D0B8]/45 p-5 sm:p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F001B] mb-2">
                    Verified reviews only
                  </p>
                  <p className="font-mono text-xs sm:text-sm leading-relaxed text-[#191919]/80">
                    Approved client and collaborator reviews will appear here as CINQCLUB
                    collects real feedback. No fictional testimonials are displayed.
                  </p>
                </div>
              )}
            </motion.div>

            {/* Right Column: Feedback Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 bg-[#191919] text-[#F0EBD5] p-5 sm:p-8 border border-[#191919] shadow-[6px_6px_0px_#8F001B] sm:shadow-[10px_10px_0px_#8F001B]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EBD5]/15 pb-4">
                <h3 className="font-condensed text-3xl sm:text-4xl uppercase">
                  Leave feedback
                </h3>
                <span className="font-mono text-[11px] text-[#D8C96A] uppercase tracking-[0.12em]">
                  feedback.form
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#D8D0B8]">Rating</p>
                    {displayedRating > 0 && (
                      <span className="font-mono text-xs text-[#D8C96A]">
                        {displayedRating} / 5 stars
                      </span>
                    )}
                  </div>
                  <div
                    className="mt-2 flex flex-wrap gap-1.5 sm:gap-2"
                    onMouseLeave={() => setHoveredRating(0)}
                    role="group"
                    aria-label="Select feedback rating"
                  >
                    {Array.from({ length: 5 }).map((_, index) => {
                      const starValue = index + 1;
                      const isFilled = starValue <= displayedRating;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoveredRating(starValue)}
                          aria-label={`${starValue} out of 5 stars`}
                          aria-pressed={rating === starValue}
                          className={`inline-flex h-11 w-11 items-center justify-center border transition-colors cursor-pointer ${
                            isFilled
                              ? 'border-[#D8C96A] bg-[#8F001B] text-[#D8C96A]'
                              : 'border-[#F0EBD5]/20 text-[#D8D0B8] hover:border-[#F0EBD5] hover:text-[#F0EBD5]'
                          }`}
                        >
                          <Star size={20} fill={isFilled ? 'currentColor' : 'none'} />
                        </button>
                      );
                    })}
                  </div>
                  {errors.rating && (
                    <p role="alert" className="mt-1.5 font-mono text-xs text-[#D8C96A]">
                      {errors.rating}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
                    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
                  ].map((field) => {
                    const errorId = `feedback-${field.key}-error`;
                    return (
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
                          autoComplete={field.autoComplete}
                          value={form[field.key]}
                          onChange={(event) => {
                            setForm({ ...form, [field.key]: event.target.value });
                            if (errors[field.key]) setErrors({ ...errors, [field.key]: undefined });
                          }}
                          placeholder={field.placeholder}
                          aria-invalid={Boolean(errors[field.key])}
                          aria-describedby={errors[field.key] ? errorId : undefined}
                          className="w-full min-h-[46px] border border-[#F0EBD5]/25 bg-[#F0EBD5] text-[#191919] px-3.5 py-2.5 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8C96A] focus:ring-2 focus:ring-[#D8C96A]"
                        />
                        {errors[field.key] && (
                          <p id={errorId} role="alert" className="mt-1.5 font-mono text-xs text-[#D8C96A]">
                            {errors[field.key]}
                          </p>
                        )}
                      </div>
                    );
                  })}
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
                    rows={4}
                    value={form.message}
                    onChange={(event) => {
                      setForm({ ...form, message: event.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share your experience..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'feedback-message-error' : undefined}
                    className="w-full border border-[#F0EBD5]/25 bg-[#F0EBD5] text-[#191919] px-3.5 py-3 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8C96A] focus:ring-2 focus:ring-[#D8C96A] resize-y"
                  />
                  {errors.message && (
                    <p id="feedback-message-error" role="alert" className="mt-1.5 font-mono text-xs text-[#D8C96A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  <button
                    type="submit"
                    disabled={!CONTACT.email}
                    className="w-full sm:w-auto min-h-[48px] bg-[#8F001B] text-[#F0EBD5] px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
                  >
                    Open email application →
                  </button>
                  {!CONTACT.email && (
                    <p className="font-mono text-xs text-[#D8D0B8]/80">
                      Feedback submission will be enabled after the official CINQCLUB email is configured.
                    </p>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Verified Reviews Grid when REVIEWS is populated */}
          {REVIEWS.length > 0 && (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {REVIEWS.map((review, index) => (
                <motion.article
                  key={`${review.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="min-h-56 border border-[#191919]/20 bg-[#D8D0B8]/45 p-6 sm:p-8 flex flex-col justify-between"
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
          )}
        </div>

        <SectionFooter
          leftLabel="04 — feedback"
          rightLabel="verified reviews · mailto submission"
          theme="cream"
        />
      </div>
    </section>
  );
}
