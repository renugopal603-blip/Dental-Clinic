import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Search } from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function Treatments() {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filteredTreatments = treatments.filter((t) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      t.title?.toLowerCase().includes(q) ||
      t.shortDescription?.toLowerCase().includes(q) ||
      t.fullDescription?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#EAF6F8] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#13A89E] uppercase">
            Specialized Dental Care
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#183B45] sm:text-5xl">
            Our Dental Treatments
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            Explore our {treatments.length || 20} specialized dental services—each backed
            by modern diagnostics, gentle chairside care, and transparent treatment plans.
          </p>

          {/* Client-side Quick Filter */}
          <div className="mx-auto mt-7 max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments (e.g. implants, root canal, whitening)..."
                className="w-full rounded-full border border-[#E2E8F0] bg-white py-3 pl-11 pr-4 text-sm text-[#183B45] outline-none transition placeholder:text-[#64748B]/70 focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments List */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#0D5968] border-t-transparent" />
          </div>
        ) : filteredTreatments.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#EAF6F8]/50 p-10 text-center">
            <p className="text-base font-semibold text-[#183B45]">
              No treatments matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 text-sm font-semibold text-[#0D5968] hover:text-[#13A89E] hover:underline"
            >
              Show all treatments
            </button>
          </div>
        ) : (
          <div className="space-y-7">
            {filteredTreatments.map((treatment, idx) => (
              <div
                key={treatment._id || treatment.slug}
                className="group grid grid-cols-1 items-center gap-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-all duration-300 hover:border-[#13A89E] hover:shadow-md sm:p-7 lg:grid-cols-12"
              >
                <div
                  className={`image-sheen overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#EAF6F8] lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="h-60 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-72"
                  />
                </div>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#EAF6F8] px-3 py-1 text-xs font-bold text-[#0D5968]">
                      {String(idx + 1).padStart(2, '0')} / Service
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                      <Clock className="h-3.5 w-3.5 text-[#13A89E]" />
                      {treatment.duration}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold text-[#183B45] sm:text-3xl">
                    {treatment.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                    {treatment.fullDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(treatment.benefits || []).map((b) => (
                      <div key={b} className="flex items-start gap-2 text-sm text-[#183B45]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13A89E]" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <BlobButton
                      to={`/book-appointment?treatment=${encodeURIComponent(treatment.title)}`}
                      className="px-6 py-2.5 text-sm font-semibold"
                    >
                      Book Appointment
                      <ArrowRight className="h-4 w-4" />
                    </BlobButton>
                    <BlobButton
                      to={`/treatments/${treatment.slug}`}
                      variant="outline"
                      className="px-6 py-2.5 text-sm font-semibold"
                    >
                      View Details
                    </BlobButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
