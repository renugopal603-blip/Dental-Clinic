import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Binoculars,
  Calendar,
  Clock,
  Heart,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

const HERO_SLIDES = [
  {
    eyebrow: 'Healthy Smile • Happy Life',
    titleTop: 'Divya',
    titleBottom: 'Dental Clinic',
    subtitle:
      'Gentle, evidence-based dental care in Veerappa Nagar, Krishnagiri — combining modern diagnostics with personal attention.',
  },
  {
    eyebrow: 'Modern Clinical Care',
    titleTop: 'Pain-Free Root Canals',
    titleBottom: '& Dental Implants',
    subtitle:
      'Digital X-rays, ultrasonic scaling, and Class-B sterilization protocols designed for lifelong oral health.',
  },
  {
    eyebrow: 'Family & Aesthetic Care',
    titleTop: 'Confident Smiles',
    titleBottom: 'For Every Generation',
    subtitle:
      'Teeth whitening, bonding, veneers, paediatric care, and same-day emergency dental relief under one roof.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Emelda Princy',
    date: '2 months ago',
    quote:
      "A Professional Doctor with utmost sincerity and responsibility towards her Patient. I have approached her clinic for RCT treatment. I'm very satisfied with her explanation and guidance with pain free treatment.Thank you Doctor",
    initial: 'E',
    avatarBg: '#7E57C2',
    rating: 5,
  },
  {
    name: 'NAVEEN ABISHEK',
    date: '2 years ago',
    quote:
      'One of the best dental clinic in Krishnagiri.. Dr.divya is very good qualified and skilled doctor and very kind in nature. Very friendly with patient explains our dental problems very well. For good treatment in affordable price can suggest this clinic.',
    initial: 'N',
    avatarBg: '#3F51B5',
    rating: 5,
  },
  {
    name: 'Selva Kumar',
    date: '7 months ago',
    quote:
      "Best clinic i've ever visited!....Many Thanks to miss divya for the quickest and painfree treatment.",
    initial: 'S',
    avatarBg: '#E64A19',
    rating: 5,
  },
  {
    name: 'Jennifer Solomon',
    date: 'a year ago',
    quote:
      'Nice, quality of treatment is very good.affordable cost.satisfied well, very good approach.total care of treatment is nice.thank u',
    initial: 'J',
    avatarBg: '#2E7D32',
    rating: 5,
  },
  {
    name: 'Roja Venkat',
    date: '2 years ago',
    quote:
      'I went for cavities issues for this hospital doctor fix my problem and given good treatment.doctor is So friendly approach to me.They give good suggestions to keep healthy my teeth.Very good treatment you can find in this hospital..',
    initial: 'R',
    avatarBg: '#78909C',
    rating: 5,
  },
  {
    name: 'Dhanasekaran Kumar',
    date: '2 years ago',
    quote:
      'Very kind and good skilled doctor.. gone for ortho treatment . She recreated my smile TQ doctor Divya mam',
    initial: 'D',
    avatarBg: '#004D40',
    rating: 5,
  },
  {
    name: 'dhilip kumar',
    date: '2 years ago',
    quote:
      'Good ambience and friendly doctor. I visited there for a root canal treatment. Right now I feel very well.',
    initial: 'D',
    avatarBg: '#0288D1',
    rating: 5,
  },
];

const ABOUT_CLINIC_IMAGES = [
  {
    src: '/images/clinic-operatory-1.jpg',
    alt: 'Divya Dental Clinic Operatory Room',
  },
  {
    src: '/images/clinic-operatory-2.jpg',
    alt: 'Divya Dental Clinic Treatment Chair & Equipment',
  },
];

export default function Home() {
  const [treatments, setTreatments] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [aboutSlide, setAboutSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAboutSlide((prev) => (prev + 1) % ABOUT_CLINIC_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => { });
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION (Clean Split Healthcare Banner) */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#EAF6F8] lg:min-h-[580px]">
        {/* Right-side Clinic Photo with Curved Left Mask on Desktop */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%]">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80"
            alt="Divya Dental Clinic Operatory & Reception"
            className="h-72 w-full object-cover sm:h-96 lg:h-full"
          />
          <svg
            viewBox="0 0 140 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-32 lg:block"
            aria-hidden="true"
          >
            <path d="M0 0 H140 C45 165 45 435 140 600 H0 Z" fill="#EAF6F8" />
            <path
              d="M126 0 C31 165 31 435 126 600"
              stroke="#13A89E"
              strokeWidth="8"
              strokeOpacity="0.28"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="max-w-xl animate-fade-up text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#0D5968] uppercase shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#13A89E]" />
              <span>{currentHero.eyebrow}</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#183B45] sm:text-5xl lg:text-[54px]">
              {currentHero.titleTop}
              <span className="block text-[#0D5968]">{currentHero.titleBottom}</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              {currentHero.subtitle}
            </p>

            {/* 3 Trust Highlights */}
            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-center shadow-2xs sm:flex-row sm:p-3.5 sm:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold leading-snug text-[#183B45]">
                  Dr. M. Divya, BDS
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-center shadow-2xs sm:flex-row sm:p-3.5 sm:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#13A89E]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold leading-snug text-[#183B45]">
                  Sterile &amp; Digital Care
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-center shadow-2xs sm:flex-row sm:p-3.5 sm:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
                  <Heart className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold leading-snug text-[#183B45]">
                  Pain-Free Approach
                </span>
              </div>
            </div>

            {/* Dual CTAs: Book Appointment + Explore Treatments */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <BlobButton
                to="/book-appointment"
                className="px-7 py-3.5 text-sm font-semibold shadow-sm sm:text-base"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </BlobButton>
              <BlobButton
                to="/treatments"
                variant="outline"
                className="px-7 py-3.5 text-sm font-semibold sm:text-base"
              >
                Explore Treatments
              </BlobButton>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="mt-10 flex justify-center gap-2 lg:justify-start">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Hero slide ${idx + 1}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${heroIndex === idx
                  ? 'w-7 bg-[#0D5968]'
                  : 'w-2.5 bg-[#0D5968]/25 hover:bg-[#13A89E]'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT DIVYA DENTAL CLINIC + MISSION & VISION */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:gap-10 sm:p-10 lg:grid-cols-12">
          {/* Left: Auto-Scrolling Clinic Photos */}
          <div className="relative lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${aboutSlide * 100}%)` }}
              >
                {ABOUT_CLINIC_IMAGES.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="h-60 w-full shrink-0 object-cover object-center sm:h-76"
                  />
                ))}
              </div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#183B45]/60 px-2.5 py-1 backdrop-blur-xs">
                {ABOUT_CLINIC_IMAGES.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setAboutSlide(i)}
                    aria-label={`View clinic photo ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${aboutSlide === i ? 'w-5 bg-white' : 'w-2 bg-white/55'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Middle: About Copy */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
              About Divya Dental Clinic
            </span>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-[#183B45] sm:text-3xl">
              Your Trusted Dental Care Partner in Krishnagiri
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Led by Dr. M. Divya, BDS (Reg. No. 32235), we combine modern clinical
              equipment, transparent diagnosis, and gentle chairside care for families
              across Krishnagiri.
            </p>
            <div className="mt-6 flex justify-center lg:justify-start">
              <BlobButton
                to="/about"
                variant="outline"
                className="px-6 py-2.5 text-sm font-semibold"
              >
                Know More <ArrowRight className="h-4 w-4" />
              </BlobButton>
            </div>
          </div>

          {/* Right: Mission & Vision */}
          <div className="space-y-6 border-t border-[#E2E8F0] pt-6 sm:space-y-7 sm:pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#0D5968]">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#183B45]">Our Mission</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                  To deliver ethical, pain-free, and affordable dental care for every
                  smile.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F8] text-[#13A89E]">
                <Binoculars className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#183B45]">Our Vision</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                  To be Krishnagiri&apos;s most trusted dental clinic known for clinical
                  precision and warmth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TREATMENTS — Comprehensive Dental Solutions */}
      <section className="border-y border-[#E2E8F0] bg-[#EAF6F8] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
                Our Treatments
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#183B45] sm:text-4xl">
                Comprehensive Dental Solutions
              </h2>
            </div>
            <BlobButton
              to="/treatments"
              variant="outline"
              className="px-5 py-2.5 text-xs font-semibold sm:text-sm"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </BlobButton>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {treatments.map((t) => (
              <div
                key={t._id || t.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#13A89E] hover:shadow-md sm:p-5"
              >
                <div>
                  <Link
                    to={`/treatments/${t.slug}`}
                    className="image-sheen block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF6F8]"
                  >
                    <img
                      src={t.image}
                      alt={t.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <Link to={`/treatments/${t.slug}`}>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#183B45] transition-colors group-hover:text-[#0D5968]">
                      {t.title}
                    </h3>
                  </Link>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#64748B]">
                    {t.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 pt-2">
                  <Link
                    to={`/treatments/${t.slug}`}
                    className="flex-1 rounded-full border border-[#E2E8F0] px-3 py-2 text-center text-xs font-semibold text-[#183B45] transition hover:border-[#0D5968] hover:bg-[#EAF6F8] hover:text-[#0D5968]"
                  >
                    View Details
                  </Link>
                  <Link
                    to={`/book-appointment?treatment=${encodeURIComponent(t.title)}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#0D5968] px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-[#13A89E]"
                  >
                    Book Now <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH ANIMATED PATIENT REVIEWS MARQUEE */}
      <section className="w-full overflow-hidden bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
            What Our Patients Say
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#183B45] sm:text-4xl">
            Trusted by Patients in Krishnagiri
          </h2>

          {/* 5-Star Rating Pill */}
          <div className="star-arc-group mt-6 inline-flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] px-7 py-4">
            <div className="flex items-center gap-2.5 pb-1">
              {[
                { y: '5px', rot: '-10deg' },
                { y: '1px', rot: '-5deg' },
                { y: '-3px', rot: '0deg' },
                { y: '1px', rot: '5deg' },
                { y: '5px', rot: '10deg' },
              ].map((pos, i) => (
                <Star
                  key={i}
                  style={{
                    '--star-idx': i,
                    '--star-y': pos.y,
                    '--star-rot': pos.rot,
                  }}
                  className="star-arc-item h-6 w-6 fill-[#F5B82E] text-[#F5B82E]"
                />
              ))}
            </div>
            <p className="mt-1 text-sm font-bold text-[#183B45]">
              4.9 / 5.0 Google Rating{' '}
              <span className="font-medium text-[#64748B]">
                &bull; Verified Patient Reviews
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 w-full overflow-hidden sm:mt-10">
          <div className="animate-marquee-ltr flex gap-4 px-4 sm:gap-6">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="review-card flex w-[290px] shrink-0 flex-col justify-start rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition hover:border-[#13A89E] sm:w-[400px] sm:p-6"
              >
                <div className="flex items-center gap-3.5 border-b border-[#E2E8F0] pb-4">
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-11 w-11 shrink-0 rounded-full border border-[#E2E8F0] object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
                      style={{ backgroundColor: item.avatarBg || '#0D5968' }}
                    >
                      {item.initial || item.name[0]}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-[#183B45] sm:text-base">
                      {item.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            style={{ '--star-idx': i }}
                            className={`review-star-item h-3.5 w-3.5 ${i < item.rating
                              ? 'fill-current text-amber-400'
                              : 'text-slate-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-[#64748B]">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLINIC TIMINGS, EMERGENCY CONTACT & FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Clinic Timings & Emergency Contact */}
          <div className="flex flex-col justify-center rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] p-6 sm:p-10 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0D5968]">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#183B45]">
                  Clinic Timings
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#64748B] sm:text-base">
                  Mon – Sat : 9:30 AM – 8:30 PM
                </p>
                <p className="text-sm font-medium text-[#64748B] sm:text-base">
                  Sunday : 10:00 AM – 2:00 PM
                </p>
              </div>
            </div>

            <div className="my-6 h-px bg-[#E2E8F0]" />

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#13A89E]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#183B45]">
                  Appointment &amp; Emergency Helpline
                </h3>
                <div className="mt-1.5">
                  <a
                    href="tel:07339514432"
                    className="text-xl font-extrabold text-[#0D5968] transition hover:text-[#13A89E]"
                  >
                    07339514432
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Ready for a Healthier Smile? */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#0D5968] p-6 text-center text-white sm:flex-row sm:items-center sm:p-10 sm:text-left lg:col-span-6">
            <div className="sm:w-3/5">
              <h3 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                Ready for a
                <br />
                Healthier Smile?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EAF6F8]/90 sm:text-base">
                Book your appointment online and confirm directly with Divya Dental
                Clinic on WhatsApp.
              </p>
              <div className="mt-6 flex justify-center sm:justify-start">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#13A89E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0D5968]"
                >
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="sm:w-2/5">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80"
                alt="Happy Dental Patient"
                className="mx-auto h-48 w-48 rounded-2xl border-2 border-white/20 object-cover object-top sm:h-52 sm:w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
