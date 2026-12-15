import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/team';
import SectionFooter from '../components/SectionFooter';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [draft, setDraft] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');
    const subject = `Project enquiry from ${form.name.trim()}`;
    setDraft(message);
    setDraftSubject(subject);
    setCopyMessage('');
    setCopied(false);
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setCopyMessage('Message copied. Add CINQCLUB’s confirmed email address before sending.');
    } catch (error) {
      setCopied(false);
      setCopyMessage('Could not copy automatically. Select and copy the message below.');
    }
  };

  return (
    <section id="contact" className="w-full overflow-hidden">
      <div
        data-nav-theme="charcoal"
        className="border-t border-[#F0EBD5]/10 bg-grid-charcoal text-[#F0EBD5]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-[#F0EBD5]/65">
                Have a project in mind?
              </p>
              <h2 className="mt-4 font-condensed text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.9]">
                LET&apos;S TALK.
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#F0EBD5]/75 sm:text-base">
                Tell us a little about your idea. We&apos;ll prepare a message that you can copy or open in your email app.
              </p>
              <p className="mt-5 max-w-lg text-xs leading-relaxed text-[#F0EBD5]/55">
                The project does not include a verified studio email address. Add CINQCLUB&apos;s confirmed address in your email app before sending.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="border border-[#F0EBD5]/20 bg-[#F0EBD5] p-6 text-[#191919] shadow-[10px_10px_0px_#8F001B] sm:p-10"
              >
                <h3 className="font-condensed text-3xl sm:text-4xl">Tell us about it</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#191919]/70">
                  Prepare a message to review, then copy it or open it in your email app.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="How should we address you?"
                      className="w-full border border-[#191919]/30 bg-white/75 px-3.5 py-3 text-sm placeholder:text-[#191919]/45 focus:border-[#8F001B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      placeholder="you@example.com"
                      className="w-full border border-[#191919]/30 bg-white/75 px-3.5 py-3 text-sm placeholder:text-[#191919]/45 focus:border-[#8F001B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                    What would you like to make?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder="Share your idea, goals or questions."
                    className="w-full resize-y border border-[#191919]/30 bg-white/75 px-3.5 py-3 text-sm placeholder:text-[#191919]/45 focus:border-[#8F001B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-3 bg-[#191919] px-5 py-3 text-xs uppercase tracking-wider text-[#F0EBD5] transition-colors hover:bg-[#8F001B] sm:text-sm"
                >
                  Prepare message <span aria-hidden="true">→</span>
                </button>
              </form>

              {draft && (
                <div
                  role="status"
                  className="mt-7 border border-[#F0EBD5]/20 bg-[#191919] p-5 text-sm text-[#F0EBD5]"
                >
                  <p className="font-semibold">Your message draft is ready.</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F0EBD5]/70">
                    Nothing has been sent. Copy this message or open your email app, then add CINQCLUB&apos;s confirmed address.
                  </p>
                  <label htmlFor="contact-draft" className="sr-only">
                    Prepared message
                  </label>
                  <textarea
                    id="contact-draft"
                    readOnly
                    value={draft}
                    rows={5}
                    className="mt-4 w-full resize-y border border-[#F0EBD5]/20 bg-[#F0EBD5]/5 p-3 text-xs leading-relaxed"
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:?subject=${encodeURIComponent(draftSubject)}&body=${encodeURIComponent(draft)}`}
                      className="inline-flex items-center gap-2 bg-[#F0EBD5] px-3 py-2 text-xs text-[#191919] transition-colors hover:bg-[#8F001B] hover:text-[#F0EBD5]"
                    >
                      Open email app <span aria-hidden="true">→</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyDraft}
                      className="inline-flex items-center gap-2 border border-[#F0EBD5]/35 px-3 py-2 text-xs transition-colors hover:bg-[#8F001B]"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied' : 'Copy message'}
                    </button>
                    {copyMessage && <p className="text-xs text-[#F0EBD5]/75">{copyMessage}</p>}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <SectionFooter
          leftLabel="CINQCLUB — Contact"
          rightLabel="We’d love to hear what you’re planning"
          theme="charcoal"
        />
      </div>

      <div
        data-nav-theme="burgundy"
        className="border-t border-[#F0EBD5]/15 bg-grid-burgundy text-[#F0EBD5]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28 lg:px-14">
          <motion.h2
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center font-condensed text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] tracking-tight"
          >
            MEET THE PEOPLE YOU&apos;LL WORK WITH
          </motion.h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#F0EBD5]/80 sm:text-base">
            Get to know the people who bring care, ideas and craft to every project.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`min-h-48 border border-[#F0EBD5]/20 p-5 text-left ${
                  idx % 2 === 0 ? 'bg-[#191919]/40' : 'bg-[#F0EBD5]/10'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#F0EBD5]/65">
                  {member.role}
                </p>
                <h3 className="mt-3 font-condensed text-2xl sm:text-3xl">
                  {member.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F0EBD5]/80">
                  {member.contribution}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        <SectionFooter
          leftLabel="CINQCLUB — Our people"
          rightLabel="Different strengths, shared care for the work"
          theme="burgundy"
        />
      </div>
    </section>
  );
}
