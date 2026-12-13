import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.post('/contact', form);
      setSuccessMsg(
        res.data?.message || 'Thank you for reaching out! We will contact you shortly.'
      );
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || 'Unable to send message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E8F0] bg-[#EAF6F8] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
            Contact Us
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#183B45] sm:text-5xl">
            Visit Divya Dental Clinic, Krishnagiri
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            Indian Bank Opposite, Bangalore Rd, Veerappa Nagar, Krishnagiri, Tamil Nadu
            635002. Reach out via phone, WhatsApp, or the enquiry form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#183B45]">Clinic Address</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B] sm:text-sm">
              Indian Bank Opposite, Bangalore Rd, Veerappa Nagar, Krishnagiri, Tamil
              Nadu 635002
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#13A89E]">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#183B45]">Phone &amp; WhatsApp</h3>
            <div className="mt-1 space-y-1 text-sm">
              <a
                href="tel:07339514432"
                className="block font-bold text-[#0D5968] hover:text-[#13A89E]"
              >
                07339514432
              </a>
              <a
                href="https://wa.me/917339514432"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#13A89E] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp &rarr;
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#183B45]">Email Support</h3>
            <a
              href="mailto:care@divyadentalclinic.com"
              className="mt-1 block truncate text-sm font-semibold text-[#0D5968] hover:text-[#13A89E] hover:underline"
            >
              care@divyadentalclinic.com
            </a>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#13A89E]">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#183B45]">Clinic Timings</h3>
            <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
              Mon – Sat: 9:30 AM – 8:30 PM
            </p>
            <p className="text-xs text-[#64748B] sm:text-sm">
              Sunday: 10:00 AM – 2:00 PM
            </p>
          </div>
        </div>

        {/* Social Quick-Connect Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] px-6 py-4">
          <span className="text-sm font-bold text-[#183B45]">
            Connect Directly with Divya Dental Clinic
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://www.instagram.com/smilixdental/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="@divyadentalclinic on Instagram"
              style={{ '--icon-color': '#0D5968' }}
              className="icon-anim icon-anim--light icon-fill"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/p/Smilix-Dental-Multispeciality-Dental-Clinic-61590046692817/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Divya Dental Clinic on Facebook"
              style={{ '--icon-color': '#0D5968' }}
              className="icon-anim icon-anim--light icon-enter"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.youtube.com/@Smilix-o6n"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="Divya Dental Clinic on YouTube"
              style={{ '--icon-color': '#0D5968' }}
              className="icon-anim icon-anim--light icon-expand"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/917339514432"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="Chat on WhatsApp"
              style={{ '--icon-color': '#13A89E' }}
              className="icon-anim icon-anim--light icon-collapse"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="mailto:care@divyadentalclinic.com"
              aria-label="Email"
              title="Email care@divyadentalclinic.com"
              style={{ '--icon-color': '#0D5968' }}
              className="icon-anim icon-anim--light icon-collapse"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="tel:07339514432"
              aria-label="Call"
              title="Call 07339514432"
              style={{ '--icon-color': '#13A89E' }}
              className="icon-anim icon-anim--light icon-rotate"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Form + Google Map */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]/50 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#183B45]">Send Us a Message</h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Have a question about treatments or pricing? Send an enquiry below.
            </p>

            {successMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#13A89E]/40 bg-white p-4 text-sm font-medium text-[#0D5968]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#13A89E]" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="07339514432"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Treatment Inquiry"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
                />
              </div>

              <BlobButton
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3.5 text-sm font-semibold"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </BlobButton>
            </form>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]">
            <iframe
              title="Divya Dental Clinic Indian Bank Opposite Bangalore Rd Veerappa Nagar Krishnagiri Tamil Nadu 635002"
              src="https://www.google.com/maps?q=Indian+Bank+Opposite,Bangalore+Rd,Veerappa+Nagar,Krishnagiri,Tamil+Nadu+635002&output=embed"
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
