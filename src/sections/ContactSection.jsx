import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT } from '../data/contact';
import SectionFooter from '../components/SectionFooter';

export default function ContactSection({ prefillSubject = '', onPrefillConsumed }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!prefillSubject) return;
    setForm((prev) => ({ ...prev, subject: prefillSubject }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
    onPrefillConsumed?.();
  }, [prefillSubject, onPrefillConsumed]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.';
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate() || !CONTACT.email) return;

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const socialLinks = [
    { label: 'Instagram', href: CONTACT.instagram, icon: Instagram },
    { label: 'LinkedIn', href: CONTACT.linkedin, icon: Linkedin },
    { label: 'GitHub', href: CONTACT.github, icon: Github },
  ].filter((item) => item.href);

  return (
    <section id="contact" className="w-full overflow-x-clip">
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/10"
      >
        <div
          className="mx-auto max-w-[1440px] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-10 min-[900px]:gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="min-[900px]:col-span-5"
            >
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                loading="lazy"
                className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 object-contain"
              />
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-[#D8C96A]">
                04 — Contact
              </p>
              <h2 className="mt-4 font-condensed text-[clamp(2.8rem,8vw,5.75rem)] leading-[0.88] uppercase">
                Let&apos;s create
                <br />
                together.
              </h2>
              <p className="mt-5 max-w-md font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/80">
                Share a project idea, collaboration opportunity, or a question for CINQCLUB.
                Your message will open in your email application.
              </p>

              <div className="mt-7 space-y-3 font-mono text-xs sm:text-sm">
                <p>
                  <span className="text-[#D8D0B8]/70">Contact: </span>
                  <a
                    href={`tel:${CONTACT.contactPerson.replace(/\s+/g, '')}`}
                    className="text-[#F0EBD5] hover:text-[#D8C96A] transition-colors"
                  >
                    {CONTACT.contactPerson}
                  </a>
                </p>
                {CONTACT.email ? (
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[#F0EBD5] hover:text-[#D8C96A] transition-colors"
                  >
                    <Mail size={16} /> {CONTACT.email}
                  </a>
                ) : (
                  <p className="text-[#F0EBD5]/60">Official email: to be provided</p>
                )}
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit CINQCLUB on ${label}`}
                      className="w-11 h-11 border border-[#F0EBD5]/25 flex items-center justify-center hover:bg-[#8F001B] hover:border-[#8F001B] transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="min-[900px]:col-span-7 bg-[#8F001B] text-white border border-white/20 shadow-[6px_6px_0px_#F0EBD5] sm:shadow-[10px_10px_0px_#F0EBD5]"
            >
              <div className="bg-[#7B0314] border-b border-white/20 px-5 py-3 flex items-center justify-between gap-2 font-mono text-xs text-white">
                <span>CINQCLUB — contact form</span>
                <span className="text-[#D8C96A] text-[10px] uppercase tracking-[0.12em]">
                  direct.mail
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
                    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
                  ].map((field) => {
                    const errorId = `contact-${field.key}-error`;
                    return (
                      <div key={field.key}>
                        <label htmlFor={`contact-${field.key}`} className="block font-mono text-xs text-white mb-1.5">
                          {field.label}
                        </label>
                        <input
                          id={`contact-${field.key}`}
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
                          className="w-full min-h-[46px] bg-white text-[#191919] border border-white/80 px-3.5 py-2.5 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8D0B8] focus:ring-2 focus:ring-[#D8D0B8]"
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
                  <label htmlFor="contact-subject" className="block font-mono text-xs text-white mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(event) => {
                      setForm({ ...form, subject: event.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="How can CINQCLUB help?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="w-full min-h-[46px] bg-white text-[#191919] border border-white/80 px-3.5 py-2.5 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8D0B8] focus:ring-2 focus:ring-[#D8D0B8]"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 font-mono text-xs text-[#D8C96A]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs text-white mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => {
                      setForm({ ...form, message: event.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell us about your idea..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full bg-white text-[#191919] border border-white/80 px-3.5 py-3 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8D0B8] focus:ring-2 focus:ring-[#D8D0B8] resize-y"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 font-mono text-xs text-[#D8C96A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  <button
                    type="submit"
                    disabled={!CONTACT.email}
                    className="w-full sm:w-auto min-h-[48px] bg-white text-[#8F001B] px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#191919] hover:text-white border border-white transition-colors disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
                  >
                    Open email application →
                  </button>
                  {!CONTACT.email && (
                    <p className="font-mono text-xs text-white/90">
                      Email submission is unavailable until the official CINQCLUB email is configured.
                    </p>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>

        <SectionFooter
          leftLabel="04 — contact"
          rightLabel="mailto fallback · no fake submission"
          theme="charcoal"
        />
      </div>
    </section>
  );
}
