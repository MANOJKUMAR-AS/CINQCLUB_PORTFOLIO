import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT } from '../data/contact';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});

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
    if (!validate()) return;

    if (!CONTACT.email) return;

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
    <section id="contact" className="w-full overflow-hidden">
      <BrandMarquee theme="charcoal" />
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="lg:col-span-5"
            >
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                className="w-28 h-28 sm:w-36 sm:h-36 object-contain"
              />
              <p className="mt-7 font-mono text-xs uppercase tracking-[0.24em] text-[#D8D0B8]">
                06 — Contact
              </p>
              <h2 className="mt-4 font-condensed text-[64px] sm:text-[92px] leading-[0.86] uppercase">
                Let&apos;s create
                <br />
                together.
              </h2>
              <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-[#F0EBD5]/75">
                Share a project idea, collaboration opportunity or a question for CINQCLUB.
                Your message will open in your email application.
              </p>

              <div className="mt-8 space-y-3 font-mono text-sm">
                <p>
                  <span className="text-[#D8D0B8]/60">Contact: </span>
                  {CONTACT.contactPerson}
                </p>
                {CONTACT.email ? (
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2 text-[#F0EBD5] hover:text-[#D8D0B8]"
                  >
                    <Mail size={16} /> {CONTACT.email}
                  </a>
                ) : (
                  <p className="text-[#F0EBD5]/55">Official email: to be provided</p>
                )}
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit CINQCLUB on ${label}`}
                      className="w-11 h-11 border border-[#F0EBD5]/25 flex items-center justify-center hover:bg-[#8F001B] transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-7 bg-[#8F001B] text-white border border-white/20 shadow-[10px_10px_0px_#F0EBD5]"
            >
              <div className="bg-[#7B0314] border-b border-white/20 px-5 py-3 font-mono text-xs text-white">
                CINQCLUB — contact form
              </div>
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
                {[
                  { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                  { key: 'subject', label: 'Subject', type: 'text', placeholder: 'How can CINQCLUB help?' },
                ].map((field) => (
                  <div key={field.key}>
                    <label htmlFor={`contact-${field.key}`} className="block font-mono text-xs text-white mb-1.5">
                      {field.label}
                    </label>
                    <input
                      id={`contact-${field.key}`}
                      type={field.type}
                      value={form[field.key]}
                      onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(errors[field.key])}
                      className="w-full bg-white text-[#191919] border border-white/80 px-3.5 py-3 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8D0B8] focus:ring-2 focus:ring-[#D8D0B8]"
                    />
                    {errors[field.key] && (
                      <p className="mt-1 font-mono text-xs text-white">{errors[field.key]}</p>
                    )}
                  </div>
                ))}

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs text-white mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder="Tell us about your idea..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full bg-white text-[#191919] border border-white/80 px-3.5 py-3 font-mono text-sm placeholder:text-[#191919]/45 focus:outline-none focus:border-[#D8D0B8] focus:ring-2 focus:ring-[#D8D0B8] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-xs text-white">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!CONTACT.email}
                  className="w-full sm:w-auto bg-white text-[#8F001B] px-6 py-3 font-mono text-xs uppercase tracking-wider hover:bg-[#191919] hover:text-white border border-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Open email application →
                </button>
                {!CONTACT.email && (
                  <p className="font-mono text-xs text-white">
                    Email submission is unavailable until the official CINQCLUB email is configured.
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
        <SectionFooter
          leftLabel="05 — contact"
          rightLabel="mailto fallback · no fake submission"
          theme="charcoal"
        />
      </div>
    </section>
  );
}
