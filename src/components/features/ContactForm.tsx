import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Paperclip,
  X,
  CheckCircle2,
  MessageCircle,
  Mail,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS } from '../../data/business';

interface ContactFormProps {
  prefillMessage?: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ prefillMessage = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(prefillMessage);
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [files, setFiles] = useState<Array<{ file: File; previewUrl?: string }>>([]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillMessage]);

  useEffect(() => {
    return () => {
      files.forEach((f) => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, [files]);

  const validate = (vals = { name, email, phone, message }): Errors => {
    const e: Errors = {};
    if (!vals.name.trim()) e.name = 'Please enter your name.';
    if (!vals.email.trim()) e.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!vals.phone.trim()) e.phone = 'Please enter a contact phone number.';
    if (!vals.message.trim()) e.message = 'Please tell us how we can help.';
    return e;
  };

  const handleBlur = (field: keyof Errors) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate());
  };

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const next = Array.from(incoming)
      .slice(0, 6 - files.length)
      .map((file) => ({
        file,
        previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
      }));
    setFiles((prev) => [...prev, ...next]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => {
      const target = prev[index];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const buildWhatsappHref = () => {
    const fullText = `Hi Active Plumbing & Heating,\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nEnquiry:\n${message}`;
    return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(fullText)}`;
  };

  const buildMailtoHref = () => {
    const subject = `Website Enquiry from ${name}`;
    const body = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nMarketing opt-in: ${emailOptIn ? 'Yes' : 'No'}\nAttachments noted: ${files.length}\n\nMessage:\n${message}`;
    return `${BUSINESS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // bot guard
    const nextErrors = validate();
    setTouched({ name: true, email: true, phone: true, message: true });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    // Optional real backend hook if BUSINESS.formEndpoint is configured
    if (BUSINESS.formEndpoint) {
      try {
        const fd = new FormData();
        fd.append('name', name);
        fd.append('email', email);
        fd.append('phone', phone);
        fd.append('message', message);
        fd.append('email_opt_in', String(emailOptIn));
        files.forEach((f) => fd.append('attachments', f.file));
        await fetch(BUSINESS.formEndpoint, { method: 'POST', body: fd });
      } catch {
        // Fallback confirmation still offers WhatsApp/Email direct handoff
      }
    } else {
      await new Promise((r) => setTimeout(r, 450));
    }
    setSending(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setEmailOptIn(false);
    setTouched({});
    setErrors({});
    setFiles([]);
  };

  const fieldCls = (hasErr: boolean) =>
    `w-full rounded-xl bg-[#040B14]/90 border px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-all ${
      hasErr
        ? 'border-[#F87171]/70 focus:border-[#F87171] focus:ring-[#F87171]/20'
        : 'border-white/12 focus:border-[#0EA5E9] focus:ring-[#0EA5E9]/20'
    }`;

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 space-y-5"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/35">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-2xl font-bold text-white">Enquiry Ready to Send!</h3>
              <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
                Thank you, <strong className="text-white">{name}</strong>. Send your pre-filled enquiry directly via WhatsApp or Email below for our fastest response (within {BUSINESS.responseSla}).
              </p>
            </div>

            <div className="mx-auto max-w-md rounded-2xl bg-[#040B14]/70 border border-white/10 p-4 text-left text-xs text-[#CBD5E1] space-y-1">
              <div><strong className="text-white">Phone:</strong> {phone}</div>
              <div><strong className="text-white">Email:</strong> {email}</div>
              {files.length > 0 && (
                <div><strong className="text-white">Selected Photos:</strong> {files.length} (attach manually in Email/WhatsApp)</div>
              )}
              <div className="pt-1 text-[#94A3B8] whitespace-pre-line">{message}</div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-5 py-3 text-sm font-bold text-[#040B14] hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <a
                href={buildMailtoHref()}
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
            </div>

            <button
              onClick={resetForm}
              className="text-xs text-[#94A3B8] hover:text-white underline cursor-pointer"
            >
              Start another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            <div className="mb-2">
              <h3 className="text-xl font-bold text-white">Request a Free Estimate</h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                We respond within {BUSINESS.responseSla}. Need urgent help? Call{' '}
                <a href={BUSINESS.phoneHref} className="text-[#FF8C3B] font-semibold hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </p>
            </div>

            {/* Honeypot */}
            <input
              type="text"
              name="_app_id"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cf-name" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Full Name <span className="text-[#FF6A00]">*</span>
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (touched.name) setErrors(validate({ name: e.target.value, email, phone, message }));
                  }}
                  onBlur={() => handleBlur('name')}
                  placeholder="Your name"
                  className={fieldCls(Boolean(touched.name && errors.name))}
                />
                {touched.name && errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#F87171]">
                    <AlertCircle className="h-3 w-3" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cf-phone" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Phone Number <span className="text-[#FF6A00]">*</span>
                </label>
                <input
                  id="cf-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (touched.phone) setErrors(validate({ name, email, phone: e.target.value, message }));
                  }}
                  onBlur={() => handleBlur('phone')}
                  placeholder="e.g. 07346 814212"
                  className={fieldCls(Boolean(touched.phone && errors.phone))}
                />
                {touched.phone && errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#F87171]">
                    <AlertCircle className="h-3 w-3" /> {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="cf-email" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                Email Address <span className="text-[#FF6A00]">*</span>
              </label>
              <input
                id="cf-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched.email) setErrors(validate({ name, email: e.target.value, phone, message }));
                }}
                onBlur={() => handleBlur('email')}
                placeholder="you@example.com"
                className={fieldCls(Boolean(touched.email && errors.email))}
              />
              {touched.email && errors.email && (
                <p className="mt-1 flex items-center gap-1 text-[11px] text-[#F87171]">
                  <AlertCircle className="h-3 w-3" /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cf-message" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                How Can We Help? <span className="text-[#FF6A00]">*</span>
              </label>
              <textarea
                id="cf-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (touched.message) setErrors(validate({ name, email, phone, message: e.target.value }));
                }}
                onBlur={() => handleBlur('message')}
                placeholder="Describe your boiler issue, postcode, or installation enquiry..."
                className={fieldCls(Boolean(touched.message && errors.message))}
              />
              {touched.message && errors.message && (
                <p className="mt-1 flex items-center gap-1 text-[11px] text-[#F87171]">
                  <AlertCircle className="h-3 w-3" /> {errors.message}
                </p>
              )}
            </div>

            {/* Drag & Drop Photo Upload Preview */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                addFiles(e.dataTransfer.files);
              }}
              className={`rounded-xl border border-dashed p-3.5 transition-colors ${
                dragActive
                  ? 'border-[#0EA5E9] bg-[#0EA5E9]/10'
                  : 'border-white/15 bg-white/[0.02] hover:border-white/25'
              }`}
            >
              <input
                id="cf-attachments"
                name="attachments"
                ref={fileInputRef}
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={(e) => addFiles(e.target.files)}
                className="hidden"
              />
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer"
                >
                  <Paperclip className="h-3.5 w-3.5" />
                  Attach Photos (Boiler / Fault / Leak)
                </button>
                <span className="text-[11px] text-[#64748B]">
                  {files.length}/6 attached
                </span>
              </div>

              {files.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {files.map((item, i) => (
                    <div
                      key={`${item.file.name}-${i}`}
                      className="relative flex items-center gap-2 rounded-lg bg-[#040B14] border border-white/10 pr-7 pl-1.5 py-1 text-[11px] text-[#E2E8F0]"
                    >
                      {item.previewUrl ? (
                        <img src={item.previewUrl} alt="" className="h-7 w-7 rounded object-cover" />
                      ) : (
                        <Paperclip className="h-4 w-4 text-[#94A3B8] ml-1" />
                      )}
                      <span className="max-w-[120px] truncate">{item.file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        aria-label={`Remove ${item.file.name}`}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F87171] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#94A3B8] cursor-pointer select-none">
              <input
                id="cf-email-opt-in"
                name="emailOptIn"
                type="checkbox"
                checked={emailOptIn}
                onChange={(e) => setEmailOptIn(e.target.checked)}
                className="mt-0.5 rounded border-white/20 bg-[#040B14] accent-[#FF6A00]"
              />
              <span>Sign up for optional service reminders, updates, and seasonal boiler offers.</span>
            </label>

            <button
              type="submit"
              disabled={sending}
              className="btn-primary-glow w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm cursor-pointer disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {sending ? 'Preparing Enquiry...' : 'Submit Estimate Request'}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
