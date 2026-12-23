import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Info, Check } from "lucide-react";
import Section from "./Section";
import { GithubIcon, LinkedinIcon } from "./Icon";
import { profile } from "../data/portfolio";

// Set VITE_FORMSPREE_ENDPOINT in .env to receive messages by email. See README.
const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (v.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "", website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // honeypot caught a bot
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: "error", text: "Please fix the highlighted fields." });
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    if (!ENDPOINT) {
      // Email service not configured: open the visitor's email app with the message filled in.
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ type: "info", text: "Your email app should open with the message ready to send. If it doesn't, write to " + profile.email + "." });
      return;
    }

    setStatus({ type: "sending", text: "Sending your message…" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ type: "success", text: "Thank you! Your message has been sent. I will reply soon." });
      setValues({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus({ type: "error", text: `The message could not be sent. Please email ${profile.email} directly.` });
    }
  };

  const info = [
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  const fieldErr = (k) => (errors[k] ? <p id={`err-${k}`} className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400">{errors[k]}</p> : null);

  return (
    <Section id="contact" title="Let’s start a conversation!" intro="I’m open to Embedded Engineer internships and entry-level roles. Send a message and I’ll reply as soon as I can." alt>
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-4">
          {info.map(({ icon: I, label, value, href }) => (
            <div key={label} className="card flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-600/10 text-royal-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                <I className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                {href ? (
                  <a href={href} className="break-all font-semibold text-navy-900 hover:text-royal-600 dark:text-white dark:hover:text-cyan-300">{value}</a>
                ) : (
                  <p className="font-semibold text-navy-900 dark:text-white">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">
              <LinkedinIcon className="h-5 w-5" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">
              <GithubIcon className="h-5 w-5" /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.form
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card space-y-5 p-6 sm:p-8"
          aria-label="Contact form"
        >
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
            {fieldErr("name")}
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">Your email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} className="field" aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
            {fieldErr("email")}
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">Message</label>
            <textarea id="contact-message" name="message" rows={5} value={values.message} onChange={onChange} className="field resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined} />
            {fieldErr("message")}
          </div>
          {/* Honeypot: hidden from people, filled by bots */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} /></label>
          </div>

          <button type="submit" disabled={status.type === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
            <Send className="h-5 w-5" aria-hidden="true" />
            {status.type === "sending" ? "Sending…" : "Send message"}
          </button>

          <div aria-live="polite" className="min-h-[1.5rem]">
            {status.text && (
              <p className={`flex items-start gap-2 text-[15px] font-medium ${status.type === "error" ? "text-red-600 dark:text-red-400" : status.type === "success" ? "text-emerald-700 dark:text-emerald-400" : "text-royal-600 dark:text-cyan-300"}`}>
                {status.type === "success" ? <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> : <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />}
                {status.text}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
