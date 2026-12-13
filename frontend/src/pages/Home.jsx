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
    subtitle: 'Advanced Dental Care for a Brighter, Healthier Smile',
  },
  {
    eyebrow: '3D Digital Dentistry',
    titleTop: 'Pain-Free Implants',
    titleBottom: '& Smile Architecture',
    subtitle: 'Computer-Guided Precision & Class-B Sterilization in Krishnagiri, Tamil Nadu',
  },
  {
    eyebrow: 'Family & Pediatric Care',
    titleTop: 'Gentle Specialists',
    titleBottom: 'For Every Generation',
    subtitle: 'Single-Sitting Root Canals, Clear Aligners & Kids Dentistry Under One Roof',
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
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => { });
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div className="bg-[#F4FAFE]">
      {/* 1. HERO SECTION (Curved Split Banner matching mockup) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E6F4FC] via-[#F2F9FE] to-[#DCF0FA] lg:min-h-[580px]">
        {/* Right-side Reception Photo with Curved Left Mask on Desktop */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%]">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80"
            alt="Divya Dental Clinic Reception"
            className="h-72 w-full object-cover sm:h-96 lg:h-full"
          />
          {/* Curved Gradient/Cyan Arc Overlay separating left text & right photo */}
          <svg
            viewBox="0 0 140 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-36 lg:block"
            aria-hidden="true"
          >
            <path d="M0 0 H140 C40 165 40 435 140 600 H0 Z" fill="#EDF7FD" />
            <path
              d="M128 0 C28 165 28 435 128 600"
              stroke="#7DD3FC"
              strokeWidth="14"
              strokeOpacity="0.55"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:py-24">
          <div className="max-w-xl animate-fade-up text-center lg:text-left">
            {/* Eyebrow with horizontal flanking lines */}
            <div className="flex items-center justify-center gap-3 text-xs font-bold tracking-wide text-[#0E6278] sm:text-sm lg:justify-start">
              <span className="h-px w-8 bg-sky-300" />
              <span>{currentHero.eyebrow}</span>
              <span className="h-px w-8 bg-sky-300" />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#0B253A] sm:text-5xl lg:text-[56px]">
              {currentHero.titleTop}
              <span className="block text-[#147B8C]">{currentHero.titleBottom}</span>
            </h1>

            <p className="mt-4 text-base font-medium text-slate-700 sm:text-xl">
              {currentHero.subtitle}
            </p>

            {/* 3 Inline Trust Badges */}
            <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-7 lg:justify-start">
              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0E6278] shadow-sm sm:h-12 sm:w-12">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Expert
                  <br />
                  Doctors
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#147B8C] shadow-sm sm:h-12 sm:w-12">
                  <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Modern
                  <br />
                  Technology
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0EA5E9] shadow-sm sm:h-12 sm:w-12">
                  <Heart className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Personalized
                  <br />
                  Care
                </span>
              </div>
            </div>

            {/* Primary Pill CTA */}
            <div className="mt-9">
              <BlobButton
                to="/book-appointment"
                className="w-full px-8 py-4 text-base font-semibold shadow-lg shadow-[#116D82]/25 sm:w-auto"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
                <ArrowRight className="h-5 w-5" />
              </BlobButton>
            </div>
          </div>

          {/* Bottom Carousel Dots */}
          <div className="mt-10 flex justify-center gap-2 lg:justify-start">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Hero slide ${idx + 1}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${heroIndex === idx
                  ? 'w-7 bg-[#0E6278]'
                  : 'w-2.5 bg-sky-300 hover:bg-sky-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT DIVYA DENTAL CLINIC + MISSION & VISION (3-Column Section) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-7 rounded-[24px] bg-white p-5 shadow-sm sm:gap-10 sm:rounded-[28px] sm:p-10 lg:grid-cols-12">
          {/* Left: Auto-Scrolling Clinic Photos */}
          <div className="relative lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-md">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${aboutSlide * 100}%)` }}
              >
                {ABOUT_CLINIC_IMAGES.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="h-60 w-full shrink-0 object-cover object-center sm:h-80"
                  />
                ))}
              </div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-xs">
                {ABOUT_CLINIC_IMAGES.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setAboutSlide(i)}
                    aria-label={`View clinic photo ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      aboutSlide === i ? 'w-5 bg-white' : 'w-2 bg-white/55'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Middle: About Copy */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <span className="text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
              About Divya Dental Clinic
            </span>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-[#0B253A] sm:text-3xl">
              Your Trusted Dental Care Partner in Krishnagiri, Tamil Nadu
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              At Divya Dental Clinic, we are committed to providing
              world-class dental care with advanced technology, experienced specialists
              and a patient-first approach.
            </p>
            <div className="mt-5 flex justify-center sm:mt-6 lg:justify-start">
              <BlobButton
                to="/about"
                variant="outline"
                className="px-6 py-3 text-sm font-bold"
              >
                Know More <ArrowRight className="h-4 w-4" />
              </BlobButton>
            </div>
          </div>

          {/* Right: Mission & Vision */}
          <div className="space-y-6 border-t border-slate-100 pt-6 sm:space-y-8 sm:pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0EA5E9]">
                <Target className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  To deliver exceptional dental care for every smile.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#147B8C]">
                <Binoculars className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">Our Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  To be the most trusted dental hospital in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TREATMENTS — Comprehensive Dental Solutions */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-12">
        <div className="rounded-[24px] bg-white p-5 shadow-sm sm:rounded-[28px] sm:p-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
              <span className="h-px w-8 bg-sky-200" />
              <span>Our Treatments</span>
              <span className="h-px w-8 bg-sky-200" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B253A] sm:text-4xl">
              Comprehensive Dental Solutions
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {treatments.map((t) => (
              <div
                key={t._id || t.slug}
                className="treatment-curtain-card group flex flex-col justify-between rounded-[20px] border border-sky-200 bg-white p-5 text-center shadow-sm hover:-translate-y-1 hover:border-[#0B253A] hover:shadow-xl"
              >
                <div>
                  <Link
                    to={`/treatments/${t.slug}`}
                    className="image-sheen block aspect-[4/3] w-full overflow-hidden rounded-xl bg-sky-50"
                  >
                    <img
                      src={t.image}
                      alt={t.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <Link to={`/treatments/${t.slug}`}>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#0B253A] transition-colors duration-300 group-hover:text-white">
                      {t.title}
                    </h3>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-sky-100">
                    {t.shortDescription}
                  </p>
                </div>

                <BlobButton
                  to={`/book-appointment?treatment=${encodeURIComponent(t.title)}`}
                  variant="outline"
                  className="mt-4 px-4 py-2 text-xs font-bold"
                >
                  Book Now <ArrowRight className="h-3.5 w-3.5" />
                </BlobButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH ANIMATED PATIENT REVIEWS MARQUEE (Left-to-Right) */}
      <section className="w-full overflow-hidden py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-3 text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
            <span className="h-px w-8 bg-sky-200" />
            <span>What Our Patients Say</span>
            <span className="h-px w-8 bg-sky-200" />
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B253A] sm:text-4xl">
            Trusted by Thousands
          </h2>

          {/* Dribbble-Inspired Arced 5-Star Animated Trust Badge Above Reviews */}
          <div className="star-arc-group mx-auto mt-5 inline-flex flex-col items-center rounded-2xl border border-sky-100 bg-white px-5 py-3.5 shadow-sm sm:mt-6 sm:px-7 sm:py-4">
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
                  className="star-arc-item h-7 w-7 fill-[#F5B82E] text-[#F5B82E] drop-shadow-sm"
                />
              ))}
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#0B253A]">
              4.9 / 5.0 Google Rating{' '}
              <span className="font-medium text-slate-500">
                &bull; Verified Patient Reviews
              </span>
            </p>
          </div>
        </div>

        <div className="mt-7 w-full overflow-hidden sm:mt-10">
          <div className="animate-marquee-ltr flex gap-4 px-4 sm:gap-6">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="review-card flex w-[280px] shrink-0 flex-col justify-start rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:w-[420px] sm:p-6"
              >
                {/* Profile Picture & Name ABOVE */}
                <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-full border border-sky-100 object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                      style={{ backgroundColor: item.avatarBg || '#0E6278' }}
                    >
                      {item.initial || item.name[0]}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-bold text-[#0B253A]">
                      {item.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            style={{ '--star-idx': i }}
                            className={`review-star-item h-4 w-4 ${i < item.rating
                              ? 'fill-current text-amber-400'
                              : 'text-slate-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-400">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Review Text BELOW in Double Quotations */}
                <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLINIC TIMINGS, EMERGENCY CONTACT & FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 sm:pb-20 sm:pt-6">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Clinic Timings & Emergency Contact */}
          <div className="flex flex-col justify-center rounded-2xl bg-[#E8F6FC] p-6 shadow-sm sm:p-10 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#147B8C] shadow-sm">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">
                  Clinic Timings
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-700 sm:text-base">
                  Mon – Sat : 9:30 AM – 8:30 PM
                </p>
                <p className="text-sm font-medium text-slate-700 sm:text-base">
                  Sunday : 10:00 AM – 2:00 PM
                </p>
              </div>
            </div>

            <div className="my-5 h-px bg-sky-200/80 sm:my-6" />

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#147B8C] shadow-sm">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">
                  Emergency Contact
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1">
                  <a
                    href="tel:07339514432"
                    className="text-lg font-extrabold text-[#0B253A] hover:text-[#0E6278] sm:text-xl"
                  >
                    07339514432
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Ready for a Healthier Smile? */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#E6F4FA] to-[#D6EFFA] p-6 text-center shadow-sm sm:flex-row sm:items-center sm:p-10 sm:text-left lg:col-span-6">
            <div className="relative z-10 sm:w-3/5">
              <h3 className="text-2xl font-extrabold leading-snug text-[#0E6278] sm:text-3xl">
                Ready for a
                <br />
                Healthier Smile?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Book your appointment now and take the first step towards a brighter
                smile.
              </p>
              <div className="mt-5 flex justify-center sm:mt-6 sm:justify-start">
                <BlobButton
                  to="/book-appointment"
                  className="px-7 py-3.5 text-base font-semibold shadow-sm"
                >
                  Book Appointment <ArrowRight className="h-5 w-5" />
                </BlobButton>
              </div>
            </div>

            <div className="mt-6 sm:mt-0 sm:w-2/5">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80"
                alt="Happy Dental Patient"
                className="mx-auto h-52 w-52 rounded-2xl object-cover object-top shadow-md sm:h-56 sm:w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
