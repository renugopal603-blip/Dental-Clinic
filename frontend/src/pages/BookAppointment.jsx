import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  ShieldCheck,
  Smile,
  Stethoscope,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

const CLINIC_WHATSAPP_NUMBER = '917339514432';

function buildWhatsAppBookingUrl(booking) {
  const lines = [
    '*New Appointment Request - Divya Dental Clinic*',
    booking.bookingId ? `Booking ID: ${booking.bookingId}` : null,
    `Name: ${booking.patientName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Service: ${booking.treatment}`,
    `Date: ${booking.appointmentDate}`,
    `Time Slot: ${booking.appointmentTime}`,
    booking.message ? `Message: ${booking.message}` : null,
  ].filter(Boolean);

  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const todayStr = getTodayDateString();

  const [treatments, setTreatments] = useState([]);
  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    email: '',
    treatment: searchParams.get('treatment') || '',
    appointmentDate: todayStr,
    appointmentTime: '10:30 AM',
    message: '',
  });

  const [btnState, setBtnState] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side validation
    if (form.patientName.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.treatment) {
      setErrorMsg('Please select a dental treatment.');
      return;
    }
    if (form.appointmentDate < todayStr) {
      setErrorMsg('Past dates cannot be booked. Please select today or a future date.');
      return;
    }

    setBtnState('loading');
    try {
      const [res] = await Promise.all([
        api.post('/appointments', form),
        new Promise((resolve) => setTimeout(resolve, 950)),
      ]);
      if (res.data?.success) {
        const savedBooking = res.data.data;
        const whatsappUrl = buildWhatsAppBookingUrl(savedBooking);
        setBtnState('success');
        setTimeout(() => {
          setConfirmedBooking(savedBooking);
          setBtnState('idle');
          const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
          if (!win) {
            window.location.href = whatsappUrl;
          }
        }, 850);
      } else {
        setBtnState('idle');
      }
    } catch (err) {
      setBtnState('idle');
      setErrorMsg(
        err.response?.data?.message ||
          'Could not complete booking. Please check your details and try again.'
      );
    }
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setForm({
      patientName: '',
      phone: '',
      email: '',
      treatment: '',
      appointmentDate: todayStr,
      appointmentTime: '10:30 AM',
      message: '',
    });
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#EAF6F8] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#13A89E] uppercase">
            <CalendarCheck2 className="h-4 w-4" /> Online Appointment
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#183B45] sm:text-5xl">
            Book Your Dental Visit
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            Schedule a consultation at Divya Dental Clinic, Veerappa Nagar,
            Krishnagiri and send your booking directly via WhatsApp.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {confirmedBooking ? (
          /* BOOKING CONFIRMATION CARD */
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#13A89E]/40 bg-white p-6 shadow-sm animate-fade-up sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF6F8] text-[#13A89E]">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-[#183B45]">
                Appointment Request Confirmed!
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Your appointment has been saved. WhatsApp is opening with your booking
                details pre-filled — please tap <strong>Send</strong> in WhatsApp to
                notify the clinic.
              </p>

              <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] px-6 py-3">
                <span className="block text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  Booking Reference ID
                </span>
                <span className="text-2xl font-extrabold tracking-wide text-[#0D5968]">
                  {confirmedBooking.bookingId}
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]/40 p-5 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Patient Name</span>
                <p className="font-bold text-[#183B45]">{confirmedBooking.patientName}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Phone Number</span>
                <p className="font-bold text-[#183B45]">{confirmedBooking.phone}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Email Address</span>
                <p className="font-bold text-[#183B45]">{confirmedBooking.email}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Status</span>
                <p className="mt-0.5 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800">
                  {confirmedBooking.status}
                </p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-semibold text-[#64748B]">Treatment</span>
                <p className="font-bold text-[#0D5968]">{confirmedBooking.treatment}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Date</span>
                <p className="font-bold text-[#183B45]">
                  {confirmedBooking.appointmentDate}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#64748B]">Time Slot</span>
                <p className="font-bold text-[#183B45]">
                  {confirmedBooking.appointmentTime}
                </p>
              </div>
              {confirmedBooking.message && (
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-[#64748B]">Notes</span>
                  <p className="text-[#183B45]">{confirmedBooking.message}</p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppBookingUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#13A89E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0D5968]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <BlobButton
                type="button"
                onClick={handleBookAnother}
                className="px-6 py-3 text-sm font-semibold"
              >
                Book Another Appointment
              </BlobButton>
              <BlobButton
                to="/"
                variant="outline"
                className="px-6 py-3 text-sm font-semibold"
              >
                Return to Home
              </BlobButton>
            </div>
          </div>
        ) : (
          /* BOOKING FORM */
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-7"
            >
              <h2 className="text-xl font-bold text-[#183B45]">Patient &amp; Visit Details</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Fill in your details below to reserve your preferred consultation slot.
              </p>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    name="patientName"
                    required
                    value={form.patientName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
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
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>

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
                    placeholder="patient@example.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Select Treatment *
                  </label>
                  <select
                    name="treatment"
                    required
                    value={form.treatment}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
                  >
                    <option value="">-- Choose Treatment --</option>
                    {treatments.map((t) => (
                      <option key={t._id || t.slug} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Appointment Date *
                  </label>
                  <input
                    type="date"
                    name="appointmentDate"
                    required
                    min={todayStr}
                    value={form.appointmentDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold text-[#183B45]">
                    Preferred Appointment Time *
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, appointmentTime: slot }))
                        }
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          form.appointmentTime === slot
                            ? 'border-[#0D5968] bg-[#0D5968] text-white'
                            : 'border-[#E2E8F0] bg-[#EAF6F8]/40 text-[#183B45] hover:border-[#13A89E]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#183B45]">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share any symptoms, tooth pain, or preferences..."
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#EAF6F8]/40 px-4 py-3 text-sm text-[#183B45] outline-none transition focus:border-[#13A89E] focus:bg-white focus:ring-2 focus:ring-[#13A89E]/20"
                  />
                </div>
              </div>

              <div className="mt-7 flex justify-center">
                <button
                  type="submit"
                  disabled={btnState !== 'idle'}
                  aria-label="Confirm Appointment"
                  className={`relative flex h-13 items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    btnState === 'loading'
                      ? 'w-13 bg-white shadow-sm'
                      : btnState === 'success'
                      ? 'w-full bg-[#13A89E] text-white'
                      : 'w-full bg-[#0D5968] text-white hover:bg-[#13A89E]'
                  }`}
                >
                  {btnState === 'idle' && (
                    <span className="inline-flex items-center gap-2 text-sm sm:text-base">
                      <CalendarCheck2 className="h-5 w-5" />
                      Confirm Appointment
                    </span>
                  )}

                  {btnState === 'loading' && (
                    <svg
                      viewBox="0 0 56 56"
                      className="h-13 w-13"
                      aria-hidden="true"
                    >
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke="#13A89E"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="150.8"
                        strokeDashoffset="150.8"
                        className="confirm-ring-svg"
                      />
                    </svg>
                  )}

                  {btnState === 'success' && (
                    <Check className="confirm-check-icon h-7 w-7 stroke-[3] text-white" />
                  )}
                </button>
              </div>
            </form>

            {/* Right 4-Step Dental Process Timeline */}
            <aside className="flex lg:col-span-5">
              <div className="relative flex w-full flex-col justify-between gap-8 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]/60 p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="absolute bottom-16 left-[59px] top-16 w-px bg-[#13A89E]/35 sm:left-[67px]"
                />

                {[
                  {
                    step: 1,
                    icon: ClipboardCheck,
                    title: 'Book Your Consultation',
                    desc: 'Choose your preferred service, date, and time slot in under a minute.',
                  },
                  {
                    step: 2,
                    icon: Stethoscope,
                    title: 'Confirm on WhatsApp',
                    desc: 'Your booking details open pre-filled in WhatsApp for instant clinic confirmation.',
                  },
                  {
                    step: 3,
                    icon: ShieldCheck,
                    title: 'Personalized Treatment Plan',
                    desc: 'Dr. M. Divya explains your oral health clearly with transparent care options.',
                  },
                  {
                    step: 4,
                    icon: Smile,
                    title: 'Achieve Your Confident Smile',
                    desc: 'Comfortable, gentle treatment designed for lasting dental wellness.',
                  },
                ].map((item) => (
                  <div key={item.step} className="process-step group relative flex items-start gap-5">
                    <div className="relative shrink-0">
                      <div className="process-icon-box flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white text-[#0D5968]">
                        <item.icon className="h-7 w-7" />
                      </div>
                      <span className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#0D5968] text-xs font-bold text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#13A89E]">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#183B45] transition-colors group-hover:text-[#0D5968]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
