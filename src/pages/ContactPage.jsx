import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import emailjs from '@emailjs/browser';
import { Helmet } from 'react-helmet';
import { PROFILE } from '../data/portfolioData';
import Topbar from '../components/Topbar';
import SiteFooter from '../components/SiteFooter';

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_aez74f9';
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ag9ciur';
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Qb_fFG-ySA9dwuy1F';

const SOCIALS = [
  { label: 'GitHub', href: PROFILE.githubUrl, icon: FaGithub },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, icon: FaLinkedin },
  { label: 'LeetCode', href: PROFILE.leetcodeUrl, icon: SiLeetcode },
  { label: 'X', href: PROFILE.xUrl, icon: FaXTwitter },
  { label: 'YouTube', href: PROFILE.youtubeUrl, icon: FaYoutube },
];

const WavyFieldLine = () => (
  <div className="wave-input-line" aria-hidden="true">
    <div className="wave-input-track" />
    <div className="wave-input-track-active" />
  </div>
);

const ContactPage = () => {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '', detail: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry from ${form.name.trim() || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, and message.',
        detail: '',
      });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '', detail: '' });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: payload.name,
          to_name: 'Manan Patel',
          from_email: payload.email,
          reply_to: payload.email,
          to_email: PROFILE.email,
          message: payload.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus({
        type: 'success',
        message: 'Message sent! I will get back to you shortly.',
        detail: '',
      });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS send failed:', error);
      const reason = error?.text || error?.message || '';
      setStatus({
        type: 'error',
        message: 'Could not send via the form right now.',
        detail: reason
          ? `Service response: ${reason}`
          : 'You can send your message directly using the email button below.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Hire Me &amp; Contact | Manan Patel</title>
        <meta
          name="description"
          content="Get in touch with Manan Patel for freelance web & mobile builds, SaaS MVPs, AI integrations, or engineering roles."
        />
      </Helmet>

      <Topbar tone="dark" />

      <div className="hoarding-shell">
        <section className="page-card grid-dark text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-[calc(100vh-110px)] flex items-center">
          <div className="max-w-[1260px] w-full mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
              <div className="flex flex-col justify-center">
                <p className="font-code text-xs uppercase tracking-[0.2em] text-[#E8C24A] mb-4">
                  Available for opportunities
                </p>
                <motion.h1
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="font-display text-[clamp(4.6rem,11vw,9.5rem)] leading-[0.84] text-[#F0E6D2]"
                >
                  LET&apos;S
                  <br />
                  <span className="text-[#E8C24A]">WORK</span>
                </motion.h1>
                <p className="text-sm sm:text-base text-[#C2B49B] mt-6 max-w-md leading-relaxed">
                  {PROFILE.availability}
                </p>

                {/* Direct Contact & Social Row */}
                <div className="mt-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F0E6D2]/90">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 hover:text-[#E8C24A] transition-colors font-medium"
                    >
                      <FiMail className="text-[#E8C24A]" size={16} />
                      {PROFILE.email}
                    </a>
                    <span className="inline-flex items-center gap-2 text-[#C2B49B]">
                      <FiMapPin className="text-[#E8C24A]" size={16} />
                      {PROFILE.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {SOCIALS.map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="w-11 h-11 rounded-xl bg-[#101E19] border border-[#F0E6D2]/15 text-[#F0E6D2] flex items-center justify-center hover:bg-[#E8C24A] hover:text-[#0A1411] hover:border-[#E8C24A] hover:-translate-y-0.5 transition-all"
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 26 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.6 }}
                className="flex flex-col justify-center"
              >
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                  <div className="wave-input-group">
                    <label
                      htmlFor="contact-name"
                      className="block font-code text-[11px] uppercase tracking-[0.18em] text-[#C2B49B] mb-1 transition-colors"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="What's your name?"
                      required
                      className="w-full bg-transparent border-0 outline-none focus:outline-none focus-visible:outline-none py-3 text-xl md:text-2xl text-[#F0E6D2] placeholder-[#C2B49B]/45"
                    />
                    <WavyFieldLine />
                  </div>

                  <div className="wave-input-group">
                    <label
                      htmlFor="contact-email"
                      className="block font-code text-[11px] uppercase tracking-[0.18em] text-[#C2B49B] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your email address"
                      required
                      className="w-full bg-transparent border-0 outline-none focus:outline-none focus-visible:outline-none py-3 text-xl md:text-2xl text-[#F0E6D2] placeholder-[#C2B49B]/45"
                    />
                    <WavyFieldLine />
                  </div>

                  <div className="wave-input-group">
                    <label
                      htmlFor="contact-message"
                      className="block font-code text-[11px] uppercase tracking-[0.18em] text-[#C2B49B] mb-1"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell me about your project, timeline, or role"
                      required
                      className="w-full bg-transparent border-0 outline-none focus:outline-none focus-visible:outline-none py-3 text-xl md:text-2xl text-[#F0E6D2] placeholder-[#C2B49B]/45 resize-none"
                    />
                    <WavyFieldLine />
                  </div>

                  {status.type && (
                    <div
                      role="status"
                      className={`rounded-2xl px-4 py-3.5 text-sm border ${
                        status.type === 'success'
                          ? 'bg-[#144536]/45 text-[#F0E6D2] border-[#1D5E4A]'
                          : 'bg-[#101E19] text-[#F0E6D2] border-[#E8C24A]/50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 font-medium">
                        {status.type === 'success' ? (
                          <FiCheckCircle size={17} className="mt-0.5 shrink-0" />
                        ) : (
                          <FiAlertCircle size={17} className="mt-0.5 shrink-0" />
                        )}
                        <div className="space-y-1">
                          <p>{status.message}</p>
                          {status.detail && (
                            <p className="text-xs opacity-85 font-code">
                              {status.detail}
                            </p>
                          )}
                          {status.type === 'error' && (
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-1.5 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#F0E6D2] transition-colors"
                            >
                              Send via Email App <FiArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-3 font-display text-2xl tracking-[0.06em] bg-[#E8C24A] text-[#0A1411] rounded-full px-10 py-4 hover:bg-[#F0E6D2] hover:scale-[1.03] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
};

export default ContactPage;
