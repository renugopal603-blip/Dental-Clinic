import {
  ArrowRight,
  Award,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Target,
} from 'lucide-react';
import BlobButton from '../components/BlobButton';

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-sky-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-sm font-bold tracking-wider text-teal-600 uppercase">
            About Us
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Divya Dental Clinic
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Delivering evidence-based, ethical, and pain-free dental care in Veerappa
            Nagar, Krishnagiri with a team of MDS specialists and digital clinical
            workflows.
          </p>
        </div>
      </section>

      {/* Hospital Introduction */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="image-sheen overflow-hidden rounded-[24px] border border-sky-100 bg-[#0a0a0a] shadow-lg">
            <img
              src="/images/divya-about.jpg"
              alt="Divya Dental Clinic - Dr. M. Divya BDS"
              className="aspect-[16/9] w-full object-contain object-center"
            />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              A Modern Multispeciality Dental Hub in Krishnagiri, Tamil Nadu
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Founded to bridge the gap between clinical precision and patient comfort,
              Divya Dental Clinic brings together Prosthodontics,
              Endodontics, Orthodontics, Pedodontics, and Oral Surgery in one serene
              facility.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every operatory is equipped with digital radiography, intraoral cameras, and
              ergonomic chairs so patients can see and understand their diagnosis clearly
              before any treatment begins.
            </p>
            <BlobButton
              to="/book-appointment"
              className="mt-6 px-6 py-3.5 text-sm font-semibold"
            >
              Schedule a Visit <ArrowRight className="h-4 w-4" />
            </BlobButton>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-sky-50 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-[20px] border border-teal-600/25 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-slate-900">Our Mission</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              To provide painless, transparent, and technologically advanced dental care
              tailored to each patient&apos;s long-term oral health—making specialist
              dentistry accessible and stress-free for families in Veerappa Nagar and
              across Krishnagiri.
            </p>
          </div>

          <div className="rounded-[20px] border border-sky-500/25 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              To be Krishnagiri&apos;s most trusted dental clinic recognized
              for clinical integrity, international sterilization standards, and
              lifelike restorative and cosmetic outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities & Services */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Hospital Facilities &amp; Standards
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built for safety, diagnostic accuracy, and patient comfort.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: '7-Step Class-B Sterilization',
                desc: 'Every instrument undergoes ultrasonic cleaning, sealed pouching, and vacuum autoclave sterilization.',
              },
              {
                icon: Award,
                title: '3D CBCT & Digital Scanners',
                desc: 'High-precision 3D imaging for guided implants, impacted wisdom teeth, and clear aligners.',
              },
              {
                icon: HeartHandshake,
                title: 'Dedicated Pediatric Wing',
                desc: 'Calm, child-friendly space designed to eliminate dental anxiety for young patients.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-sky-100 bg-sky-50/50 p-6"
              >
                <item.icon className="h-8 w-8 text-teal-600" />
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
