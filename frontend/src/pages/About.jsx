import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  HeartHandshake,
  Phone,
  ShieldCheck,
  Stethoscope,
  Target,
} from 'lucide-react';
import BlobButton from '../components/BlobButton';

export default function About() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#E2E8F0] bg-[#EAF6F8] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
            About Us
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#183B45] sm:text-5xl">
            Divya Dental Clinic
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            Delivering evidence-based, ethical, and pain-free dental care in Veerappa
            Nagar, Krishnagiri with modern digital diagnostics and gentle clinical
            attention.
          </p>
        </div>
      </section>

      {/* Clinic Introduction */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="image-sheen overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0a0a0a]">
            <img
              src="/images/divya-about.jpg"
              alt="Divya Dental Clinic - Dr. M. Divya BDS"
              className="aspect-[16/9] w-full object-contain object-center"
            />
          </div>
          <div>
            <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
              Our Clinic
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#183B45] sm:text-3xl">
              A Modern Dental Care Hub in Krishnagiri, Tamil Nadu
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Founded to bridge the gap between clinical precision and patient comfort,
              Divya Dental Clinic provides comprehensive preventive, restorative,
              endodontic, cosmetic, paediatric, and surgical dental treatments under one
              welcoming roof.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Our operatory is equipped with digital dental X-rays, ultrasonic scaling,
              and strict sterilization workflows so every patient understands their
              diagnosis clearly before treatment begins.
            </p>
            <BlobButton
              to="/book-appointment"
              className="mt-6 px-6 py-3 text-sm font-semibold"
            >
              Schedule a Visit <ArrowRight className="h-4 w-4" />
            </BlobButton>
          </div>
        </div>
      </section>

      {/* Dentist Profile & Qualifications */}
      <section className="border-y border-[#E2E8F0] bg-[#EAF6F8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF6F8] px-3 py-1 text-xs font-bold text-[#0D5968]">
                <Stethoscope className="h-3.5 w-3.5 text-[#13A89E]" />
                Chief Dental Surgeon
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#183B45] sm:text-3xl">
                Dr. M. Divya, BDS
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#13A89E]">
                Dental Surgeon &bull; Reg. No. 32235
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Known by patients across Krishnagiri for her calm, reassuring manner and
                clear step-by-step explanations, Dr. M. Divya focuses on pain-free root
                canal treatments, tooth-colored fillings, dental implants, cosmetic smile
                enhancements, and gentle care for children and seniors.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  'Transparent diagnosis & affordable treatment options',
                  'Gentle, anxiety-free chairside care for all ages',
                  'Strict Class-B instrument sterilization standards',
                  'Same-day emergency dental pain relief',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 text-sm text-[#183B45]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13A89E]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] p-6 lg:col-span-5">
              <h3 className="text-base font-bold text-[#183B45]">
                Consultation &amp; Clinic Hours
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#64748B]">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5968]" />
                  <div>
                    <p className="font-semibold text-[#183B45]">Monday – Saturday</p>
                    <p>9:30 AM – 8:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5968]" />
                  <div>
                    <p className="font-semibold text-[#183B45]">Sunday</p>
                    <p>10:00 AM – 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#13A89E]" />
                  <a
                    href="tel:07339514432"
                    className="font-bold text-[#0D5968] hover:text-[#13A89E]"
                  >
                    07339514432
                  </a>
                </div>
              </div>
              <div className="mt-6">
                <BlobButton
                  to="/book-appointment"
                  className="w-full px-5 py-3 text-sm font-semibold"
                >
                  Book Consultation <ArrowRight className="h-4 w-4" />
                </BlobButton>
              </div>
            </div>
          </div>

          {/* Clinic Operatory Photos */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="image-sheen overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <img
                src="/images/clinic-operatory-1.jpg"
                alt="Divya Dental Clinic Operatory Room"
                className="h-64 w-full object-cover object-center sm:h-72"
              />
            </div>
            <div className="image-sheen overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <img
                src="/images/clinic-operatory-2.jpg"
                alt="Divya Dental Clinic Dental Chair & Digital Unit"
                className="h-64 w-full object-cover object-center sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#183B45]">Our Mission</h3>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              To provide painless, transparent, and technologically modern dental care
              tailored to each patient&apos;s long-term oral health—making quality
              dentistry accessible for families across Krishnagiri.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#13A89E]">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#183B45]">Our Vision</h3>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              To be Krishnagiri&apos;s most trusted dental clinic recognized for clinical
              integrity, strict sterilization standards, and comfortable, lasting smile
              care.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities & Standards */}
      <section className="border-t border-[#E2E8F0] bg-[#EAF6F8]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-[#183B45]">
              Clinic Facilities &amp; Standards
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Built for safety, diagnostic accuracy, and patient comfort.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Class-B Sterilization',
                desc: 'Every instrument undergoes ultrasonic cleaning, sealed pouching, and vacuum autoclave sterilization.',
              },
              {
                icon: Award,
                title: 'Digital Dental X-Ray',
                desc: 'Low-radiation digital imaging for fast, accurate assessment of cavities, roots, and wisdom teeth.',
              },
              {
                icon: HeartHandshake,
                title: 'Family & Paediatric Care',
                desc: 'Calm, welcoming chairside care designed to eliminate dental anxiety for children and adults.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#183B45]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
