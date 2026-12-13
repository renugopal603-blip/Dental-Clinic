import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, ChevronDown, Menu, X } from 'lucide-react';
import api from '../api/api';
import BlobButton from './BlobButton';

const DEFAULT_TREATMENT_LINKS = [
  { label: 'Teeth whitening', slug: 'teeth-whitening' },
  { label: 'Bonding', slug: 'bonding' },
  { label: 'Check-ups', slug: 'check-ups' },
  { label: 'Cosmetic procedures', slug: 'cosmetic-procedures' },
  { label: 'Dental implants', slug: 'dental-implants' },
  { label: 'Dentures & bridges', slug: 'dentures-and-bridges' },
  { label: 'Emergency care', slug: 'emergency-care' },
  { label: 'Extractions', slug: 'extractions' },
  { label: 'Fillings and sealants', slug: 'fillings-and-sealants' },
  { label: 'Laser dentistry', slug: 'laser-dentistry' },
  { label: 'Mouth guards', slug: 'mouth-guards' },
  { label: 'Online dentist booking', slug: 'online-dentist-booking' },
  { label: 'Oral surgery', slug: 'oral-surgery' },
  { label: 'Paediatrics', slug: 'paediatrics' },
  { label: 'Root canals', slug: 'root-canals' },
  { label: 'Teeth cleaning', slug: 'teeth-cleaning' },
  { label: 'Teeth reshaping', slug: 'teeth-reshaping' },
  { label: 'Veneers & crowns', slug: 'veneers-and-crowns' },
  { label: 'X-ray', slug: 'x-ray' },
  { label: 'Scaling', slug: 'scaling' },
];

export function SmilixToothLogo({ light = false }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-12 w-12 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="smilixGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={light ? '#FFFFFF' : '#38BDF8'} />
          <stop offset="100%" stopColor={light ? '#E0F2FE' : '#0E6278'} />
        </linearGradient>
      </defs>
      <path
        d="M15 8C10.5 8 7 12 7 17.5C7 22.5 9.5 26 11.5 31C13 34.8 13.5 40 16.5 40C19.2 40 20 35.5 24 35.5C28 35.5 28.8 40 31.5 40C34.5 40 35 34.8 36.5 31C38.5 26 41 22.5 41 17.5C41 12 37.5 8 33 8C29.5 8 27 10 24 10C21 10 18.5 8 15 8Z"
        stroke="url(#smilixGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 18.5C18.5 22 29.5 22 31.5 18.5"
        stroke={light ? '#7DD3FC' : '#0EA5E9'}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const [treatmentLinks, setTreatmentLinks] = useState(DEFAULT_TREATMENT_LINKS);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => {
        if (res.data?.data?.length) {
          setTreatmentLinks(
            res.data.data.map((t) => ({ label: t.title, slug: t.slug }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-base font-bold transition-colors duration-300 lg:text-[17px] ${isActive
      ? 'text-[#0E6278] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#38BDF8]'
      : 'text-slate-700 hover:text-[#0E6278]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
          <SmilixToothLogo />
          <div>
            <span className="block whitespace-nowrap text-lg font-extrabold leading-none tracking-tight text-[#0B253A] sm:text-xl">
              Divya Dental Clinic
            </span>
            <span className="mt-1 block text-xs font-semibold text-slate-600">
              crafting healthy smiles
            </span>
          </div>
        </Link>

        {/* Desktop Links (6 items matching mockup) */}
        <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Treatments Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setTreatmentsOpen(true)}
            onMouseLeave={() => setTreatmentsOpen(false)}
          >
            <NavLink
              to="/treatments"
              className={({ isActive }) =>
                `relative flex items-center gap-1 py-1 text-base font-bold transition-colors duration-300 lg:text-[17px] ${isActive
                  ? 'text-[#0E6278] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#38BDF8]'
                  : 'text-slate-700 hover:text-[#0E6278]'
                }`
              }
            >
              Treatments
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${treatmentsOpen ? 'rotate-180' : ''
                  }`}
              />
            </NavLink>

            <div
              className={`absolute left-0 top-full w-[460px] origin-top pt-3 transition-all duration-300 ${treatmentsOpen
                ? 'visible scale-y-100 opacity-100'
                : 'invisible scale-y-90 opacity-0'
                }`}
            >
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-sky-100 bg-[#0E6278] p-3 shadow-xl">
                <div className="flex flex-col gap-0.5">
                  {treatmentLinks
                    .slice(0, Math.ceil(treatmentLinks.length / 2))
                    .map((item) => (
                      <Link
                        key={item.slug}
                        to={`/treatments/${item.slug}`}
                        onClick={() => setTreatmentsOpen(false)}
                        className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                      >
                        {item.label}
                      </Link>
                    ))}
                </div>
                <div className="flex flex-col gap-0.5">
                  {treatmentLinks
                    .slice(Math.ceil(treatmentLinks.length / 2))
                    .map((item) => (
                      <Link
                        key={item.slug}
                        to={`/treatments/${item.slug}`}
                        onClick={() => setTreatmentsOpen(false)}
                        className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                      >
                        {item.label}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <NavLink to="/book-appointment" className={navLinkClass}>
            Appointments
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Desktop Pill CTA */}
        <div className="hidden items-center lg:flex">
          <BlobButton
            to="/book-appointment"
            className="px-7 py-3.5 text-base font-bold shadow-md shadow-[#0E6278]/20"
          >
            <Calendar className="h-5 w-5" />
            Book Appointment
          </BlobButton>
        </div>

        {/* Mobile/Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-xl border border-sky-200 bg-sky-50 p-2.5 text-[#0B253A] lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile/Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-sky-100 bg-white px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col space-y-1.5">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-sky-50"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-sky-50"
            >
              About Us
            </NavLink>
            <div>
              <div className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-sky-50">
                <NavLink
                  to="/treatments"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-slate-800"
                >
                  Treatments
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
                  aria-label="Toggle Treatments Submenu"
                  className="rounded-lg p-1 text-slate-600 hover:bg-sky-100"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${mobileTreatmentsOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>
              </div>
              {mobileTreatmentsOpen && (
                <div className="mt-1 ml-3 flex flex-col space-y-1 border-l-2 border-sky-200 pl-3">
                  {treatmentLinks.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/treatments/${item.slug}`}
                      onClick={() => {
                        setMobileTreatmentsOpen(false);
                        setMobileOpen(false);
                      }}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 hover:bg-sky-50 hover:text-[#0E6278]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink
              to="/book-appointment"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-sky-50"
            >
              Appointments
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-sky-50"
            >
              Contact
            </NavLink>
            <BlobButton
              to="/book-appointment"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-5 py-3 text-base font-semibold"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </BlobButton>
          </div>
        </div>
      )}
    </header>
  );
}
