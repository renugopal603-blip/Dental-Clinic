import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { SmilixToothLogo } from './Navbar';

const FOOTER_SERVICES = [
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

export default function Footer() {
  return (
    <footer className="bg-[#0D5968] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 p-1.5 ring-1 ring-white/15">
                <SmilixToothLogo light />
              </div>
              <div>
                <span className="block text-lg font-extrabold leading-tight text-white">
                  Divya Dental Clinic
                </span>
                <span className="block text-[11px] font-medium tracking-wide text-[#EAF6F8]/90 uppercase">
                  Crafting Healthy Smiles
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm font-semibold text-[#EAF6F8]">
              Healthy Smile. Happy Life.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#EAF6F8]/80">
              Comprehensive, gentle, and modern dental care in Veerappa Nagar,
              Krishnagiri, Tamil Nadu.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[#EAF6F8]/90">
              <Link to="/about" className="rounded-lg bg-white/10 px-2.5 py-1 transition hover:bg-[#13A89E]">
                About Us
              </Link>
              <Link to="/treatments" className="rounded-lg bg-white/10 px-2.5 py-1 transition hover:bg-[#13A89E]">
                Treatments
              </Link>
              <Link to="/book-appointment" className="rounded-lg bg-white/10 px-2.5 py-1 transition hover:bg-[#13A89E]">
                Book Visit
              </Link>
              <Link to="/contact" className="rounded-lg bg-white/10 px-2.5 py-1 transition hover:bg-[#13A89E]">
                Contact
              </Link>
            </div>
          </div>

          {/* Column 2: All Available Services */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold tracking-wider text-[#EAF6F8] uppercase">
              Our Services
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#EAF6F8]/85 sm:text-sm">
              <div className="flex flex-col gap-2">
                {FOOTER_SERVICES.slice(0, 10).map((service) => (
                  <Link
                    key={service.slug}
                    to={`/treatments/${service.slug}`}
                    className="transition hover:text-white hover:underline"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {FOOTER_SERVICES.slice(10).map((service) => (
                  <Link
                    key={service.slug}
                    to={`/treatments/${service.slug}`}
                    className="transition hover:text-white hover:underline"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Clinic Info & Social Media */}
          <div className="space-y-4 text-sm text-[#EAF6F8]/90 lg:col-span-4">
            <h3 className="text-sm font-bold tracking-wider text-[#EAF6F8] uppercase">
              Clinic Info
            </h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#13A89E]" />
                <span>
                  Indian Bank Opposite, Bangalore Rd, Veerappa Nagar, Krishnagiri, Tamil
                  Nadu 635002
                </span>
              </div>
              <div className="flex items-center gap-2.5 font-semibold text-white">
                <Phone className="h-4 w-4 shrink-0 text-[#13A89E]" />
                <a href="tel:07339514432" className="hover:text-[#EAF6F8] hover:underline">
                  07339514432
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#13A89E]" />
                <a
                  href="mailto:info@divyadentalclinic.com"
                  className="truncate hover:text-white hover:underline"
                >
                  info@divyadentalclinic.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-bold tracking-wider text-[#EAF6F8]/80 uppercase">
                Connect With Us
              </h4>
              <div className="mt-3 flex flex-nowrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/smilixdental/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="@divyadentalclinic on Instagram"
                  style={{ '--icon-color': '#13A89E' }}
                  className="icon-anim icon-fill"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/p/Smilix-Dental-Multispeciality-Dental-Clinic-61590046692817/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Divya Dental Clinic on Facebook"
                  style={{ '--icon-color': '#13A89E' }}
                  className="icon-anim icon-enter"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/@Smilix-o6n"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="Divya Dental Clinic on YouTube"
                  style={{ '--icon-color': '#13A89E' }}
                  className="icon-anim icon-expand"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href="mailto:info@divyadentalclinic.com"
                  aria-label="Email Divya Dental Clinic"
                  title="Email info@divyadentalclinic.com"
                  style={{ '--icon-color': '#13A89E' }}
                  className="icon-anim icon-collapse"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href="tel:07339514432"
                  aria-label="Call Divya Dental Clinic"
                  title="Call 07339514432"
                  style={{ '--icon-color': '#13A89E' }}
                  className="icon-anim icon-rotate"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#09424E] py-4 text-xs text-[#EAF6F8]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span>
            &copy; {new Date().getFullYear()} Divya Dental Clinic. All Rights Reserved.
          </span>
          <span>Dr. M. Divya, BDS &bull; Krishnagiri, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
