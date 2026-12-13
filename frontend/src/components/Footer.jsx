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
    <footer className="bg-[#0A4A63] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-3"
            >
              <SmilixToothLogo light />
              <div>
                <span className="block text-xl font-extrabold leading-none text-white">
                  Divya Dental Clinic
                </span>
                <span className="mt-0.5 block text-xs font-medium text-sky-100">
                  crafting healthy smiles
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm font-medium text-sky-200">
              Healthy Smile. Happy Life.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-sky-100/80">
              Precision digital dentistry, pain-free root canals, implants, and family
              dental care in Veerappa Nagar, Krishnagiri, Tamil Nadu.
            </p>
          </div>

          {/* Column 2: All Available Services */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-white">Our Services</h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-sky-100 sm:flex sm:flex-row sm:gap-10 sm:text-sm">
              <div className="flex flex-col gap-2.5">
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
              <div className="flex flex-col gap-2.5">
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

          {/* Column 3: Follow Us (5 animated icons in a straight line) */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white">Follow Us</h3>
            <div className="mt-4 flex flex-nowrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/smilixdental/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="@divyadentalclinic on Instagram"
                style={{ '--icon-color': '#DD2A7B' }}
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
                style={{ '--icon-color': '#1877F2' }}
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
                style={{ '--icon-color': '#FF0000' }}
                className="icon-anim icon-expand"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="mailto:info@divyadentalclinic.com"
                aria-label="Email Divya Dental Clinic"
                title="Email info@divyadentalclinic.com"
                style={{ '--icon-color': '#0EA5E9' }}
                className="icon-anim icon-collapse"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:07339514432"
                aria-label="Call Divya Dental Clinic"
                title="Call 07339514432"
                style={{ '--icon-color': '#10B981' }}
                className="icon-anim icon-rotate"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 4: Location, Phone & Email */}
          <div className="space-y-3 text-sm text-sky-100 lg:col-span-2">
            <h3 className="text-base font-bold text-white">Clinic Info</h3>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>Indian Bank Opposite, Bangalore Rd, Veerappa Nagar, Krishnagiri, Tamil Nadu 635002</span>
            </div>
            <div className="flex items-center gap-2 font-semibold text-white">
              <Phone className="h-4 w-4 shrink-0 text-sky-300" />
              <a href="tel:07339514432" className="hover:text-sky-200">
                07339514432
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sky-300" />
              <a
                href="mailto:info@divyadentalclinic.com"
                className="truncate hover:text-white hover:underline"
              >
                info@divyadentalclinic.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#073547] py-4 text-xs text-sky-100/80 sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} Divya Dental Clinic. All
            Rights Reserved.
          </span>
          <span>
            Designed with <span className="text-rose-400">&hearts;</span> for Healthy
            Smiles
          </span>
        </div>
      </div>
    </footer>
  );
}
