import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';
import { setCursorVariant } from '@/lib/cursorStore';
import { EASE, staggerParent, staggerChild } from '@/lib/anim';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [sent, setSent] = useState(false);

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.email.trim()) {
      e.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email';
    }
    if (!form.message.trim()) e.message = 'Please enter a message';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-ink py-32 md:py-48"
    >
      {/* Orange ambient glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-flame/[0.1] blur-[140px]" />
      <div className="pointer-events-none absolute top-1/4 left-0 h-[300px] w-[300px] rounded-full bg-flame/[0.06] blur-[120px]" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel number="06" label="CONTACT" />

        <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left — headline */}
          <div>
            {['LET\'S', 'BUILD', 'SOMETHING.'].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h2
                  initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                  className={`font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl ${
                    i === 1 ? 'flame-gradient' : 'text-bone'
                  }`}
                >
                  {line}
                </motion.h2>
              </div>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="mt-10 max-w-sm font-body text-base leading-relaxed text-bone-soft/60 md:text-lg"
            >
              Have an idea, project or question? Let's start a conversation.
            </motion.p>
          </div>

          {/* Right — form with staggered fields */}
          <motion.form
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-8"
            noValidate
          >
            {/* Name */}
            <motion.div variants={staggerChild} className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="font-body text-xs uppercase tracking-wider text-bone-muted"
              >
                NAME
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onFocus={() => setCursorVariant('hover', '')}
                onMouseEnter={() => setCursorVariant('hover', '')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`border-b bg-transparent py-3 font-body text-base text-bone outline-none transition-all duration-300 placeholder:text-bone-muted/50 focus:border-flame focus:shadow-[0_4px_20px_-8px_rgba(255,90,0,0.4)] ${
                  errors.name ? 'border-flame-red' : 'border-white/15'
                }`}
                placeholder="Your name"
              />
              {errors.name && (
                <span className="font-body text-xs text-flame-red">
                  {errors.name}
                </span>
              )}
            </motion.div>

            {/* Email */}
            <motion.div variants={staggerChild} className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-body text-xs uppercase tracking-wider text-bone-muted"
              >
                EMAIL
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onMouseEnter={() => setCursorVariant('hover', '')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`border-b bg-transparent py-3 font-body text-base text-bone outline-none transition-all duration-300 placeholder:text-bone-muted/50 focus:border-flame focus:shadow-[0_4px_20px_-8px_rgba(255,90,0,0.4)] ${
                  errors.email ? 'border-flame-red' : 'border-white/15'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && (
                <span className="font-body text-xs text-flame-red">
                  {errors.email}
                </span>
              )}
            </motion.div>

            {/* Message */}
            <motion.div variants={staggerChild} className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-body text-xs uppercase tracking-wider text-bone-muted"
              >
                MESSAGE
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onMouseEnter={() => setCursorVariant('hover', '')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`border-b bg-transparent py-3 font-body text-base text-bone outline-none transition-all duration-300 placeholder:text-bone-muted/50 focus:border-flame focus:shadow-[0_4px_20px_-8px_rgba(255,90,0,0.4)] ${
                  errors.message ? 'border-flame-red' : 'border-white/15'
                }`}
                placeholder="Tell us about your idea..."
              />
              {errors.message && (
                <span className="font-body text-xs text-flame-red">
                  {errors.message}
                </span>
              )}
            </motion.div>

            {/* Submit */}
            <motion.button
              variants={staggerChild}
              type="submit"
              onMouseEnter={() => setCursorVariant('cta', 'GO')}
              onMouseLeave={() => setCursorVariant('default')}
              className="group mt-4 flex items-center justify-center gap-2 self-start rounded-full bg-flame px-7 py-3.5 font-body text-sm font-semibold text-ink transition-all duration-300 hover:bg-flame-bright hover:shadow-[0_0_30px_rgba(255,90,0,0.4)] active:scale-95"
            >
              {sent ? (
                <>
                  SENT
                  <Check size={16} />
                </>
              ) : (
                <>
                  SEND MESSAGE
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
