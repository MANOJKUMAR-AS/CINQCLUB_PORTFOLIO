import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';

export default function ContactSection() {
  const terminalRef = useRef(null);
  const inView = useInView(terminalRef, { once: true, amount: 0.3 });

  const [compileProgress, setCompileProgress] = useState(0);
  const [bootComplete, setBootComplete] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        setCompileProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setBootComplete(true);
            return 100;
          }
          return prev + 5;
        });
      }, 45);
      return () => clearInterval(interval);
    }, 1250);

    return () => clearTimeout(startTimeout);
  }, [inView]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.requirements.trim()) return;
    setSubmitted(true);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText('hello@cinqclub.example');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    const formEl = document.getElementById('enquiry-terminal');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="contact" className="w-full overflow-hidden">
      {/* 1. Dark Terminal Interface with Cream Window (Frames 00:49 - 00:54) */}
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/10"
      >
        <div
          id="enquiry-terminal"
          ref={terminalRef}
          className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-20 sm:py-28"
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl bg-[#F0EBD5] text-[#191919] shadow-[10px_10px_0px_#8F001B] border border-[#191919]"
          >
            {/* Cream/Beige Terminal Titlebar */}
            <div className="bg-[#D8D0B8] border-b border-[#191919]/20 px-4 sm:px-6 py-3 flex items-center justify-between font-mono text-xs text-[#191919]/80">
              <span>cinqclub — say_hello.sh</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#8F001B]" />
                <span className="w-2.5 h-2.5 bg-[#191919]" />
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-6 sm:p-10 font-mono text-sm sm:text-base space-y-5">
              {/* Animated Command Prompt Sequence from Video */}
              <div className="text-lg sm:text-xl font-bold text-[#191919]">
                <TypedLine
                  text="$ ./start-project"
                  speed={32}
                  showCursor={!bootComplete}
                  cursorClassName="bg-[#191919]"
                />
              </div>

              <div className="space-y-1.5">
                <p className="text-[#8F001B] font-medium">&gt; what are you building?</p>
                <div className="text-[#191919] pl-3">
                  <TypedLine
                    text="something nobody has seen before"
                    speed={22}
                    delay={550}
                    showCursor={false}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[#8F001B] font-medium">&gt; compiling five minds...</p>
                <div className="w-full h-3.5 bg-[#D8D0B8] overflow-hidden">
                  <div
                    className="h-full bg-[#8F001B] transition-all duration-100"
                    style={{ width: `${compileProgress}%` }}
                  />
                </div>
                {bootComplete && (
                  <p className="font-bold text-[#191919] flex items-center gap-1">
                    <span>✓ ready.</span>
                    <span className="inline-block w-2.5 h-5 bg-[#191919] animate-cursor ml-1" />
                  </p>
                )}
              </div>

              {/* Interactive Enquiry Form */}
              <div className="pt-6 border-t border-[#191919]/20">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <p className="text-xs uppercase tracking-wider text-[#191919]/60">
                      // input your project brief below
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs text-[#8F001B] font-semibold mb-1.5"
                        >
                          &gt; name:
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="your_name"
                          className="w-full bg-white/75 border border-[#191919]/35 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#191919]/35 focus:outline-none focus:border-[#8F001B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs text-[#8F001B] font-semibold mb-1.5"
                        >
                          &gt; email:
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full bg-white/75 border border-[#191919]/35 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#191919]/35 focus:outline-none focus:border-[#8F001B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-requirements"
                        className="block text-xs text-[#8F001B] font-semibold mb-1.5"
                      >
                        &gt; project_requirements:
                      </label>
                      <textarea
                        id="contact-requirements"
                        rows={3}
                        required
                        value={form.requirements}
                        onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                        placeholder="scope, timeline, or wild idea..."
                        className="w-full bg-white/75 border border-[#191919]/35 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#191919]/35 focus:outline-none focus:border-[#8F001B] resize-y"
                      />
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="bg-[#191919] text-[#F0EBD5] px-5 py-3 text-xs sm:text-sm uppercase tracking-wider hover:bg-[#8F001B] transition-colors cursor-pointer"
                      >
                        $ ./dispatch-brief →
                      </button>
                      <span className="text-[11px] text-[#191919]/55">
                        stdout: direct studio response
                      </span>
                    </div>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#191919] text-[#F0EBD5] p-5 space-y-3"
                  >
                    <p className="text-[#F0EBD5] font-bold">
                      ✓ brief compiled for {form.name} ({form.email})
                    </p>
                    <p className="text-xs text-[#F0EBD5]/75 leading-relaxed">
                      &gt; queued for five minds. expect a response soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', requirements: '' });
                      }}
                      className="border border-[#F0EBD5]/35 px-3 py-1.5 text-xs hover:bg-[#8F001B] hover:border-[#8F001B] transition-colors cursor-pointer"
                    >
                      $ ./new-enquiry
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <SectionFooter
          leftLabel="05 — input ~ output"
          rightLabel="interactive terminal  ·  enquiry"
          theme="charcoal"
        />
      </div>

      {/* 2. LET'S BUILD SOMETHING. Burgundy CTA Banner (Frames 00:55 - 00:57) */}
      <div
        data-nav-theme="burgundy"
        className="w-full bg-grid-burgundy text-[#F0EBD5] border-t border-[#F0EBD5]/15"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-20 sm:py-28 text-center">
          <motion.h2
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-condensed text-[64px] sm:text-[108px] lg:text-[144px] leading-[0.88] uppercase tracking-tight"
          >
            LET&apos;S BUILD
            <br />
            SOMETHING.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={copyEmail}
              className="group inline-flex items-center gap-4 bg-[#F0EBD5] text-[#191919] px-7 sm:px-10 py-4 sm:py-5 font-mono text-sm sm:text-base font-medium hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors duration-200 cursor-pointer"
            >
              <span>{copied ? 'copied: hello@cinqclub.example' : 'hello@cinqclub.example'}</span>
              {copied ? <Check size={16} /> : <span className="transition-transform group-hover:translate-x-1">→</span>}
            </button>
          </motion.div>
        </div>

        <SectionFooter
          leftLabel="05 — contact()"
          rightLabel="cinqclub collective"
          theme="burgundy"
        />
      </div>
    </section>
  );
}
