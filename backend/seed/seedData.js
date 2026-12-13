const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Treatment = require('../models/Treatment');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

const TREATMENTS_DATA = [
  {
    title: 'Teeth whitening',
    slug: 'teeth-whitening',
    shortDescription:
      'In-clinic LED laser whitening that safely brightens your smile by multiple shades in a single visit.',
    fullDescription:
      'Say goodbye to coffee, tea, and age-related staining. Our desensitizing enamel-safe whitening gel activated by cold-blue LED light delivers uniform brightness without post-treatment sensitivity.',
    benefits: [
      'Noticeably brighter smile in just 45 minutes',
      'Enamel-safe pH-balanced formula with desensitizing agents',
      'Immediate, uniform stain removal without gum irritation',
      'Includes custom post-whitening care guidance',
    ],
    procedureSteps: [
      'Shade Analysis & Enamel Polishing',
      'Protective Gingival Barrier Application',
      'LED-Activated Whitening Gel Cycles',
      'Desensitizing Mineral Finish & Shade Review',
    ],
    duration: '45 mins',
    image: '/images/teeth-whitening.jpg',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 1,
  },
  {
    title: 'Bonding',
    slug: 'bonding',
    shortDescription:
      'Tooth-colored composite resin bonding to repair chipped edges, close small gaps, and restore tooth contours.',
    fullDescription:
      'Dental bonding uses shade-matched nano-hybrid composite resin sculpted directly onto your tooth surface and light-cured for a seamless, natural finish in a single comfortable appointment.',
    benefits: [
      'Minimally invasive with little to no enamel removal',
      'Closes small gaps and repairs chipped or worn edges',
      'Completed in a single painless clinic visit',
      'Natural shade match that blends invisibly with your teeth',
    ],
    procedureSteps: [
      'Shade Selection & Tooth Surface Preparation',
      'Gentle Conditioning & Bonding Agent Application',
      'Composite Resin Sculpting & Light Curing',
      'Contouring & High-Gloss Polishing',
    ],
    duration: '30 - 45 mins',
    image: '/images/bonding.jpg',
    iconName: 'Wand2',
    isFeatured: true,
    order: 2,
  },
  {
    title: 'Check-ups',
    slug: 'check-ups',
    shortDescription:
      'Comprehensive routine oral examinations, cavity screening, and preventive dental care planning.',
    fullDescription:
      'Regular dental check-ups help detect early decay, gum inflammation, and bite issues before they become painful or costly. Every check-up includes a thorough tooth-by-tooth exam and personalized hygiene guidance.',
    benefits: [
      'Early detection of cavities and gum disease',
      'Thorough oral cancer and soft-tissue screening',
      'Personalized preventive hygiene and diet guidance',
      'Helps avoid emergency dental pain and complex procedures',
    ],
    procedureSteps: [
      'Medical & Dental History Review',
      'Comprehensive Tooth & Gum Examination',
      'Digital Diagnostics (if needed)',
      'Clear Treatment & Preventive Care Plan',
    ],
    duration: '20 - 30 mins',
    image: '/images/check-ups.jpg',
    iconName: 'Stethoscope',
    isFeatured: true,
    order: 3,
  },
  {
    title: 'Cosmetic procedures',
    slug: 'cosmetic-procedures',
    shortDescription:
      'Customized smile aesthetics including diastema closure, gum contouring, and full smile enhancements.',
    fullDescription:
      'Our cosmetic procedures are designed around your facial symmetry and natural tooth proportions—combining composite artistry, porcelain veneers, whitening, and gentle laser gum sculpting.',
    benefits: [
      'Tailored to your facial harmony and natural smile line',
      'Improves tooth shade, symmetry, and spacing',
      'Minimally invasive aesthetic protocols',
      'Long-lasting, stain-resistant cosmetic finishes',
    ],
    procedureSteps: [
      'Smile Assessment & Goal Consultation',
      'Shade & Proportion Planning',
      'Precision Cosmetic Treatment Session',
      'Final Polishing & Care Instructions',
    ],
    duration: '45 - 90 mins',
    image: '/images/cosmetic-dentistry.jpg',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 4,
  },
  {
    title: 'Dental implants',
    slug: 'dental-implants',
    shortDescription:
      'Permanent, natural-looking titanium tooth replacements engineered for strength and lifelong stability.',
    fullDescription:
      'Our dental implant protocol replaces single, multiple, or full-arch missing teeth using biocompatible titanium posts topped with custom lifelike crowns that restore full chewing confidence.',
    benefits: [
      'Permanent, fixed tooth replacement that looks and feels natural',
      'Preserves jawbone density and facial structure',
      'Restores natural biting strength without slipping',
      'No grinding or impact on adjacent healthy teeth',
    ],
    procedureSteps: [
      'Digital Scan & Bone Assessment',
      'Gentle Implant Placement under Local Anesthesia',
      'Healing & Osseointegration Period',
      'Custom Crown Placement & Bite Check',
    ],
    duration: '60 - 90 mins',
    image: '/images/dental-implants.jpg',
    iconName: 'ShieldCheck',
    isFeatured: true,
    order: 5,
  },
  {
    title: 'Dentures & bridges',
    slug: 'dentures-and-bridges',
    shortDescription:
      'Custom-fitted complete dentures, flexible partials, and fixed dental bridges to restore missing teeth.',
    fullDescription:
      'Replace one or more missing teeth with precision-crafted fixed bridges or comfortable complete and partial dentures engineered for natural speech, balanced biting, and facial support.',
    benefits: [
      'Restores natural chewing efficiency and speech clarity',
      'Custom-fitted for all-day gum comfort',
      'Prevents remaining teeth from drifting out of alignment',
      'Available in fixed bridge, flexible, and full denture options',
    ],
    procedureSteps: [
      'Oral Assessment & Precision Impressions',
      'Bite Registration & Shade Matching',
      'Trial Try-In & Comfort Verification',
      'Final Placement & Fit Adjustments',
    ],
    duration: '2 - 4 Visits',
    image: '/images/dentures.jpg',
    iconName: 'Smile',
    isFeatured: true,
    order: 6,
  },
  {
    title: 'Emergency care',
    slug: 'emergency-care',
    shortDescription:
      'Prompt same-day relief for severe toothache, swelling, knocked-out teeth, and broken restorations.',
    fullDescription:
      'Dental emergencies cannot wait. We prioritize urgent patients experiencing acute tooth pain, dental abscesses, fractured teeth, or lost crowns with rapid pain control and immediate stabilization.',
    benefits: [
      'Fast pain relief for sudden toothaches and swelling',
      'Prompt stabilization for chipped or avulsed teeth',
      'On-site digital diagnostics to pinpoint the cause',
      'Clear follow-up plan to save affected teeth',
    ],
    procedureSteps: [
      'Rapid Triage & Pain Assessment',
      'Digital X-Ray & Source Diagnosis',
      'Immediate Pain Relief & Stabilization',
      'Definitive Treatment Scheduling',
    ],
    duration: '30 - 45 mins',
    image: '/images/emergency-care.jpg',
    iconName: 'ShieldCheck',
    isFeatured: true,
    order: 7,
  },
  {
    title: 'Extractions',
    slug: 'extractions',
    shortDescription:
      'Gentle, atraumatic simple and wisdom tooth extractions performed with profound local anesthesia.',
    fullDescription:
      'When a severely decayed, mobile, or impacted tooth needs removal, we use gentle atraumatic instruments and sterile protocols to minimize discomfort, preserve surrounding bone, and speed up healing.',
    benefits: [
      'Painless local anesthesia and calm chairside care',
      'Atraumatic technique minimizes post-op swelling',
      'Safe handling of wisdom teeth and fractured roots',
      'Clear post-extraction recovery and diet guidance',
    ],
    procedureSteps: [
      'X-Ray Evaluation & Root Assessment',
      'Profound Local Anesthesia',
      'Gentle Tooth Removal & Socket Care',
      'Gauze Packing & Recovery Instructions',
    ],
    duration: '30 - 45 mins',
    image: '/images/tooth-extraction.jpg',
    iconName: 'Stethoscope',
    isFeatured: true,
    order: 8,
  },
  {
    title: 'Fillings and sealants',
    slug: 'fillings-and-sealants',
    shortDescription:
      'Tooth-colored composite fillings and protective pit-and-fissure sealants to stop cavities early.',
    fullDescription:
      'Repair decayed teeth seamlessly with durable, mercury-free composite fillings, and shield cavity-prone molar grooves in children and adults using painless preventive dental sealants.',
    benefits: [
      '100% tooth-colored, mercury-free composite materials',
      'Protective sealants block decay in deep molar grooves',
      'Completed comfortably in a single quick visit',
      'Preserves maximum healthy natural tooth structure',
    ],
    procedureSteps: [
      'Cavity & Enamel Groove Assessment',
      'Gentle Decay Removal or Tooth Cleaning',
      'Composite Resin or Sealant Placement',
      'Light Curing, Bite Check & Polish',
    ],
    duration: '30 - 45 mins',
    image: '/images/tooth-fillings.jpg',
    iconName: 'CheckCircle',
    isFeatured: true,
    order: 9,
  },
  {
    title: 'Laser dentistry',
    slug: 'laser-dentistry',
    shortDescription:
      'Minimally invasive soft-tissue dental laser treatments for painless gum care and faster healing.',
    fullDescription:
      'Our soft-tissue dental lasers offer gentle, suture-free precision for gum depigmentation, frenectomy, gum contouring, and periodontal disinfection with minimal bleeding and rapid recovery.',
    benefits: [
      'Virtually painless with minimal anesthesia required',
      'No stitches and minimal post-procedure bleeding',
      'Faster tissue healing and reduced infection risk',
      'Ideal for gum lightening and gummy smile correction',
    ],
    procedureSteps: [
      'Clinical Evaluation & Laser Treatment Plan',
      'Protective Eyewear & Topical Numbing',
      'Precision Soft-Tissue Laser Application',
      'Quick Recovery with Minimal Downtime',
    ],
    duration: '30 - 45 mins',
    image: '/images/laser-dentistry.jpg',
    iconName: 'Zap',
    isFeatured: true,
    order: 10,
  },
  {
    title: 'Mouth guards',
    slug: 'mouth-guards',
    shortDescription:
      'Custom-fitted night guards for teeth grinding (bruxism) and protective sports mouth guards.',
    fullDescription:
      'Protect your teeth, jaw joints, and dental restorations from nighttime clenching, grinding, and sports impacts with precision-molded, comfortable custom mouth guards.',
    benefits: [
      'Prevents enamel wear, fractures, and morning jaw pain',
      'Custom-molded for comfortable breathing and fit',
      'Protects crowns, veneers, and natural teeth',
      'Available for both nighttime bruxism and active sports',
    ],
    procedureSteps: [
      'Bite & Wear Pattern Evaluation',
      'Precision Dental Impressions',
      'Custom Guard Fabrication',
      'Final Fit Check & Care Instructions',
    ],
    duration: '2 Short Visits',
    image: '/images/mouth-guards.jpg',
    iconName: 'ShieldCheck',
    isFeatured: true,
    order: 11,
  },
  {
    title: 'Online dentist booking',
    slug: 'online-dentist-booking',
    shortDescription:
      'Instant online appointment scheduling with preferred doctor selection and booking ID confirmation.',
    fullDescription:
      'Skip waiting-room delays with our convenient online dentist booking system. Choose your treatment, pick a convenient time slot, and receive an instant booking reference before you visit our Krishnagiri clinic.',
    benefits: [
      'Book anytime in under 60 seconds from phone or desktop',
      'Instant booking ID confirmation for zero confusion',
      'Select your preferred date, time slot, and service',
      'Priority check-in and reduced clinic waiting time',
    ],
    procedureSteps: [
      'Select Service & Preferred Time Slot Online',
      'Receive Instant Booking Confirmation ID',
      'Priority Check-In at Divya Dental Clinic',
      'One-on-One Doctor Consultation',
    ],
    duration: 'Instant Booking',
    image: '/images/online-dentist-booking.jpg',
    iconName: 'CheckCircle',
    isFeatured: true,
    order: 12,
  },
  {
    title: 'Oral surgery',
    slug: 'oral-surgery',
    shortDescription:
      'Safe minor oral surgical care including impacted wisdom teeth, cyst removal, and pre-prosthetic procedures.',
    fullDescription:
      'From impacted third-molar surgery to minor soft-tissue and bone procedures, our oral surgery protocols emphasize strict sterilization, gentle tissue handling, and smooth post-operative recovery.',
    benefits: [
      'Strict Class-B autoclave sterilization standards',
      'Precision surgical planning with digital X-rays',
      'Minimally invasive suturing for faster healing',
      'Dedicated post-surgical pain and recovery guidance',
    ],
    procedureSteps: [
      'Diagnostic Imaging & Surgical Evaluation',
      'Sterile Preparation & Local Anesthesia',
      'Precision Minor Surgical Procedure',
      'Suturing & Follow-Up Healing Check',
    ],
    duration: '45 - 75 mins',
    image: '/images/oral-surgery.jpg',
    iconName: 'Stethoscope',
    isFeatured: true,
    order: 13,
  },
  {
    title: 'Paediatrics',
    slug: 'paediatrics',
    shortDescription:
      'Gentle, child-friendly dental care focused on cavity prevention, fluoride protection, and happy visits.',
    fullDescription:
      'Our paediatric dental care helps children feel safe and confident in the dental chair through calm communication, gentle cavity fillings, pit-and-fissure sealants, fluoride varnish, and habit guidance.',
    benefits: [
      'Calm, fear-free approach tailored for kids and teens',
      'Preventive sealants and topical fluoride protection',
      'Early monitoring of milk teeth and jaw growth',
      'Gentle treatment for childhood cavities and toothache',
    ],
    procedureSteps: [
      'Friendly Meet-and-Greet & Oral Checkup',
      'Gentle Cleaning & Cavity Assessment',
      'Fluoride / Sealant or Restorative Care',
      'Brushing & Nutrition Tips for Parents & Kids',
    ],
    duration: '30 - 45 mins',
    image: '/images/kids-dentistry.jpg',
    iconName: 'HeartHandshake',
    isFeatured: true,
    order: 14,
  },
  {
    title: 'Root canals',
    slug: 'root-canals',
    shortDescription:
      'Pain-free rotary root canal therapy to eliminate deep tooth infection and save your natural tooth.',
    fullDescription:
      'Using precision rotary endodontics, electronic apex locators, and thorough canal disinfection, we gently remove infected pulp, relieve acute toothache, and seal your tooth comfortably.',
    benefits: [
      'Rapid relief from severe toothache and hot/cold pain',
      'Saves your natural tooth from extraction',
      'Modern rotary instruments for smooth, fast treatment',
      'High-success sealing ready for protective crowning',
    ],
    procedureSteps: [
      'Digital X-Ray & Tooth Vitality Check',
      'Painless Local Anesthesia',
      'Rotary Canal Cleaning & Disinfection',
      'Biocompatible Root Sealing & Restoration',
    ],
    duration: '45 - 60 mins',
    image: '/images/root-canal-treatment.jpg',
    iconName: 'Microscope',
    isFeatured: true,
    order: 15,
  },
  {
    title: 'Teeth cleaning',
    slug: 'teeth-cleaning',
    shortDescription:
      'Gentle professional teeth cleaning and polishing to lift surface stains and keep gums healthy.',
    fullDescription:
      'Professional teeth cleaning removes soft plaque, food debris, and tea or coffee surface stains while polishing your enamel smooth so bacteria find it harder to stick.',
    benefits: [
      'Leaves teeth feeling fresh, smooth, and visibly brighter',
      'Helps prevent gum bleeding and bad breath',
      'Removes everyday tea, coffee, and food stains',
      'Includes a preventive check of gums and enamel',
    ],
    procedureSteps: [
      'Oral Hygiene & Gum Inspection',
      'Gentle Plaque & Debris Removal',
      'High-Gloss Enamel Polishing',
      'Home Brushing & Flossing Tips',
    ],
    duration: '30 mins',
    image: '/images/teeth-cleaning.jpg',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 16,
  },
  {
    title: 'Teeth reshaping',
    slug: 'teeth-reshaping',
    shortDescription:
      'Conservative enamel contouring (odontoplasty) to smooth uneven edges and balance your smile.',
    fullDescription:
      'Teeth reshaping gently polishes away tiny enamel irregularities, slightly pointed canines, or minor overlapping edges in a quick, pain-free session—often without needing any anesthesia.',
    benefits: [
      'Quick, painless single-visit cosmetic refinement',
      'Smooths chipped, jagged, or uneven tooth edges',
      'Requires no anesthesia or recovery downtime',
      'Often paired with bonding or whitening for full results',
    ],
    procedureSteps: [
      'Smile Line & Enamel Thickness Check',
      'Precision Micro-Contouring',
      'Edge Smoothing & Bite Balance Check',
      'High-Gloss Enamel Polishing',
    ],
    duration: '20 - 30 mins',
    image: '/images/teeth-reshaping.jpg',
    iconName: 'Wand2',
    isFeatured: true,
    order: 17,
  },
  {
    title: 'Veneers & crowns',
    slug: 'veneers-and-crowns',
    shortDescription:
      'Custom porcelain veneers and metal-free zirconia crowns crafted for lifelike strength and aesthetics.',
    fullDescription:
      'Protect weakened or root-canal-treated teeth with durable zirconia crowns, or transform discolored, gapped, or worn front teeth with ultra-thin custom porcelain veneers.',
    benefits: [
      'Natural translucency and exact tooth shade matching',
      'Strengthens cracked or root-canal-treated teeth',
      'Stain-resistant porcelain and biocompatible zirconia',
      'Comfortable, long-lasting precision fit',
    ],
    procedureSteps: [
      'Shade Selection & Tooth Preparation',
      'Precision Impression & Temporary Protection',
      'Lab Fabrication of Custom Crown or Veneer',
      'Final Bonding & Bite Adjustment',
    ],
    duration: '2 Visits',
    image: '/images/crowns-and-bridges.jpg',
    iconName: 'Crown',
    isFeatured: true,
    order: 18,
  },
  {
    title: 'X-ray',
    slug: 'x-ray',
    shortDescription:
      'Low-radiation digital dental X-rays for instant, high-definition diagnosis of teeth, roots, and bone.',
    fullDescription:
      'Our digital dental X-ray imaging captures crisp radiographs in seconds with minimal radiation exposure, helping detect hidden cavities between teeth, root infections, and impacted wisdom teeth accurately.',
    benefits: [
      'Ultra-low radiation digital sensor technology',
      'Instant high-clarity images viewed chairside',
      'Detects hidden decay, root infections, and bone loss',
      'Essential accuracy for root canals, implants, and extractions',
    ],
    procedureSteps: [
      'Protective Apron Placement',
      'Quick Digital Sensor Positioning',
      'Instant High-Definition Image Capture',
      'Doctor Walkthrough of Your X-Ray Findings',
    ],
    duration: '10 - 15 mins',
    image: '/images/dental-xray.jpg',
    iconName: 'Microscope',
    isFeatured: true,
    order: 19,
  },
  {
    title: 'Scaling',
    slug: 'scaling',
    shortDescription:
      'Ultrasonic dental scaling to remove hardened tartar and calculus above and below the gumline.',
    fullDescription:
      'Unlike routine brushing, ultrasonic scaling uses gentle high-frequency vibrations and cooling water mist to dislodge calcified tartar deposits along and beneath the gumline, halting gum inflammation.',
    benefits: [
      'Eliminates hardened tartar that brushing cannot remove',
      'Stops gum bleeding, swelling, and gingivitis progression',
      'Reduces persistent bad breath at its source',
      'Protects supporting bone around your teeth',
    ],
    procedureSteps: [
      'Periodontal & Tartar Assessment',
      'Gentle Ultrasonic Calculus Removal',
      'Subgingival Rinse & Enamel Polishing',
      'Gum Care & Follow-Up Guidance',
    ],
    duration: '30 - 40 mins',
    image: '/images/scaling.jpg',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 20,
  },
];

const DOCTORS_DATA = [
  {
    name: 'Dr. Nivedha Pravin',
    slug: 'dr-nivedha-pravin',
    qualification: 'BDS, MDS (Orthodontics & Clear Aligner Specialist)',
    experienceYears: 15,
    specialization: 'Invisalign, Clear Aligners, RCT & Crowns',
    availabilityDays: 'Mon – Sat',
    consultationHours: '9:30 AM – 1:30 PM & 4:00 PM – 8:30 PM',
    bio: 'Lead dental specialist at Divya Dental Clinic, Veerappa Nagar, Krishnagiri, renowned for detailed clear aligner planning, painless root canal treatments, and patient-first clinical guidance.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    isFeatured: true,
  },
  {
    name: 'Dr. Sowmya',
    slug: 'dr-sowmya',
    qualification: 'BDS, MDS (Conservative & Preventive Dentistry)',
    experienceYears: 13,
    specialization: 'Scaling, Fillings, Extractions & Family Care',
    availabilityDays: 'Mon – Sat',
    consultationHours: '10:00 AM – 2:00 PM & 4:30 PM – 8:30 PM',
    bio: 'Known for her calm, reassuring chairside manner, Dr. Sowmya specializes in gentle tooth extractions, painless cavity fillings, ultrasonic scaling, and thorough post-care guidance.',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    isFeatured: true,
  },
];

function formatDateOffset(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function seedDatabase() {
  // 1. Seed default Admin
  const adminEmail = 'admin@smilixdental.com';
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Smilix@2026', 10);
    await Admin.create({
      name: 'Divya Dental Clinic Admin',
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
    });
    console.log('Seeded default admin: admin@smilixdental.com');
  }

  // 2. Upsert Treatments & remove deprecated services
  await Treatment.deleteMany({ slug: { $nin: TREATMENTS_DATA.map((t) => t.slug) } });
  for (const t of TREATMENTS_DATA) {
    await Treatment.updateOne({ slug: t.slug }, { $set: t }, { upsert: true });
  }
  console.log(`Synced ${TREATMENTS_DATA.length} dental treatments.`);

  // 3. Upsert Doctors & remove any others
  await Doctor.deleteMany({ slug: { $nin: DOCTORS_DATA.map((d) => d.slug) } });
  for (const d of DOCTORS_DATA) {
    await Doctor.updateOne({ slug: d.slug }, { $set: d }, { upsert: true });
  }
  console.log(`Synced ${DOCTORS_DATA.length} specialist doctors.`);

  // 4. Seed sample Appointments (for immediate Admin Dashboard preview)
  const appointmentCount = await Appointment.countDocuments();
  if (appointmentCount === 0) {
    await Appointment.insertMany([
      {
        bookingId: 'SMX-2026-1001',
        patientName: 'Ananya Subramanian',
        phone: '+91 98401 23456',
        email: 'ananya.s@example.com',
        treatment: 'Dental implants',
        doctor: 'Dr. Aravind Krishnan',
        appointmentDate: formatDateOffset(0),
        appointmentTime: '10:30 AM',
        message: 'Looking for a single molar implant consultation.',
        status: 'Confirmed',
      },
      {
        bookingId: 'SMX-2026-1002',
        patientName: 'Rahul Menon',
        phone: '+91 97890 54321',
        email: 'rahul.menon@example.com',
        treatment: 'Root canals',
        doctor: 'Dr. Priya Sundaram',
        appointmentDate: formatDateOffset(1),
        appointmentTime: '11:30 AM',
        message: 'Experiencing mild sensitivity on lower right tooth.',
        status: 'Pending',
      },
      {
        bookingId: 'SMX-2026-1003',
        patientName: 'Divya Bharathi',
        phone: '+91 90032 11223',
        email: 'divya.b@example.com',
        treatment: 'Cosmetic procedures',
        doctor: 'Dr. Karthik Venkataraman',
        appointmentDate: formatDateOffset(2),
        appointmentTime: '05:00 PM',
        message: 'Interested in clear aligners assessment.',
        status: 'Pending',
      },
      {
        bookingId: 'SMX-2026-1004',
        patientName: 'Vigneshwar Rao',
        phone: '+91 94440 88990',
        email: 'vignesh.rao@example.com',
        treatment: 'Teeth whitening',
        doctor: 'Dr. Priya Sundaram',
        appointmentDate: formatDateOffset(0),
        appointmentTime: '04:00 PM',
        message: 'Pre-wedding smile brightening session.',
        status: 'Completed',
      },
    ]);
    console.log('Seeded 4 sample appointments.');
  }
}

module.exports = { seedDatabase };
