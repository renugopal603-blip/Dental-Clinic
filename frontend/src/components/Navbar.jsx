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
          <stop offset="0%" stopColor={light ? '#FFFFFF' : '#13A89E'} />
          <stop offset="100%" stopColor={light ? '#EAF6F8' : '#0D5968'} />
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
        stroke={light ? '#13A89E' : '#13A89E'}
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
    `relative py-1.5 text-[15px] font-semibold transition-colors duration-200 ${isActive
      ? 'text-[#0D5968] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-full after:rounded-full after:bg-[#13A89E]'
      : 'text-[#183B45]/80 hover:text-[#0D5968]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6F8] p-1.5 ring-1 ring-[#E2E8F0]">
            <SmilixToothLogo />
          </div>
          <div>
            <span className="block whitespace-nowrap text-lg font-extrabold leading-tight tracking-tight text-[#183B45] sm:text-xl">
              Divya Dental Clinic
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#13A89E] uppercase">
              Crafting Healthy Smiles
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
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
                `relative flex items-center gap-1 py-1.5 text-[15px] font-semibold transition-colors duration-200 ${isActive
                  ? 'text-[#0D5968] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-full after:rounded-full after:bg-[#13A89E]'
                  : 'text-[#183B45]/80 hover:text-[#0D5968]'
                }`
              }
            >
              Treatments
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${treatmentsOpen ? 'rotate-180 text-[#13A89E]' : ''
                  }`}
              />
            </NavLink>

            <div
              className={`absolute left-0 top-full w-[480px] origin-top pt-3 transition-all duration-200 ${treatmentsOpen
                ? 'visible translate-y-0 opacity-100'
                : 'invisible -translate-y-1 opacity-0'
                }`}
            >
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#EAF6F8] px-4 py-2.5">
                  <span className="text-xs font-bold tracking-wider text-[#0D5968] uppercase">
                    Dental Services ({treatmentLinks.length})
                  </span>
                  <Link
                    to="/treatments"
                    onClick={() => setTreatmentsOpen(false)}
                    className="text-xs font-semibold text-[#13A89E] hover:text-[#0D5968]"
                  >
                    View All &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2 p-3">
                  <div className="flex flex-col gap-0.5">
                    {treatmentLinks
                      .slice(0, Math.ceil(treatmentLinks.length / 2))
                      .map((item) => (
                        <Link
                          key={item.slug}
                          to={`/treatments/${item.slug}`}
                          onClick={() => setTreatmentsOpen(false)}
                          className="block rounded-xl px-3 py-2 text-sm font-medium text-[#183B45] transition hover:bg-[#EAF6F8] hover:text-[#0D5968]"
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
                          className="block rounded-xl px-3 py-2 text-sm font-medium text-[#183B45] transition hover:bg-[#EAF6F8] hover:text-[#0D5968]"
                        >
                          {item.label}
                        </Link>
                      ))}
                  </div>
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
            className="px-6 py-2.5 text-sm font-semibold shadow-sm"
          >
            <Calendar className="h-4 w-4" />
            Book Appointment
          </BlobButton>
        </div>

        {/* Mobile/Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-xl border border-[#E2E8F0] bg-[#EAF6F8] p-2.5 text-[#183B45] transition hover:border-[#13A89E] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile/Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive
                    ? 'bg-[#EAF6F8] text-[#0D5968]'
                    : 'text-[#183B45] hover:bg-[#EAF6F8]/60'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive
                    ? 'bg-[#EAF6F8] text-[#0D5968]'
                    : 'text-[#183B45] hover:bg-[#EAF6F8]/60'
                }`
              }
            >
              About Us
            </NavLink>
            <div>
              <div className="flex items-center justify-between rounded-xl px-3.5 py-2.5 hover:bg-[#EAF6F8]/60">
                <NavLink
                  to="/treatments"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#183B45]"
                >
                  Treatments
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
                  aria-label="Toggle Treatments Submenu"
                  className="rounded-lg p-1 text-[#0D5968] hover:bg-[#EAF6F8]"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${mobileTreatmentsOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>
              </div>
              {mobileTreatmentsOpen && (
                <div className="mt-1 ml-3 grid max-h-64 grid-cols-1 gap-0.5 overflow-y-auto border-l-2 border-[#13A89E]/40 pl-3 sm:grid-cols-2">
                  {treatmentLinks.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/treatments/${item.slug}`}
                      onClick={() => {
                        setMobileTreatmentsOpen(false);
                        setMobileOpen(false);
                      }}
                      className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#64748B] hover:bg-[#EAF6F8] hover:text-[#0D5968]"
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
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive
                    ? 'bg-[#EAF6F8] text-[#0D5968]'
                    : 'text-[#183B45] hover:bg-[#EAF6F8]/60'
                }`
              }
            >
              Appointments
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive
                    ? 'bg-[#EAF6F8] text-[#0D5968]'
                    : 'text-[#183B45] hover:bg-[#EAF6F8]/60'
                }`
              }
            >
              Contact
            </NavLink>
            <div className="pt-2">
              <BlobButton
                to="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="w-full px-5 py-3 text-sm font-semibold"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </BlobButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
