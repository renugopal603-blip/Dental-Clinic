import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const [treatment, setTreatment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get(`/treatments/${slug}`)
      .then((res) => setTreatment(res.data?.data))
      .catch(() => setError('Treatment details could not be found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#0D5968] border-t-transparent" />
      </div>
    );
  }

  if (error || !treatment) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#183B45]">{error}</h1>
        <Link
          to="/treatments"
          className="mt-4 inline-flex items-center gap-2 font-semibold text-[#0D5968] hover:text-[#13A89E] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E8F0] bg-[#EAF6F8] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D5968] transition hover:text-[#13A89E]"
          >
            <ArrowLeft className="h-4 w-4" /> All Treatments
          </Link>
          <h1 className="mt-4 text-3xl font-extrabold text-[#183B45] sm:text-5xl">
            {treatment.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            {treatment.shortDescription}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="image-sheen overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]">
            <img
              src={treatment.image}
              alt={treatment.title}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <h2 className="mt-8 text-2xl font-extrabold text-[#183B45]">
            Overview &amp; Clinical Approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            {treatment.fullDescription}
          </p>

          <h3 className="mt-8 text-xl font-bold text-[#183B45]">Key Benefits</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(treatment.benefits || []).map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]/60 p-4 text-sm text-[#183B45]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#13A89E]" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {treatment.procedureSteps?.length > 0 && (
            <>
              <h3 className="mt-10 text-xl font-bold text-[#183B45]">
                Step-by-Step Procedure
              </h3>
              <div className="mt-4 space-y-3">
                {treatment.procedureSteps.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D5968] text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#183B45]">{step}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8] p-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#13A89E] uppercase">
              <Sparkles className="h-4 w-4" /> Treatment Summary
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#183B45]">
              {treatment.title}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-[#183B45]">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#0D5968]" />
                <span>Typical Duration: {treatment.duration}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5968]" />
                <span>Veerappa Nagar, Krishnagiri, Tamil Nadu</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              Ready to consult Dr. M. Divya at Divya Dental Clinic, Krishnagiri? Book
              your appointment online and confirm directly on WhatsApp.
            </p>
            <div className="mt-6 space-y-3">
              <BlobButton
                to={`/book-appointment?treatment=${encodeURIComponent(treatment.title)}`}
                className="w-full px-6 py-3.5 text-sm font-semibold"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </BlobButton>
              <a
                href="tel:07339514432"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0D5968] bg-white px-6 py-3 text-sm font-semibold text-[#0D5968] transition hover:bg-[#0D5968] hover:text-white"
              >
                <Phone className="h-4 w-4" />
                Call 07339514432
              </a>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
