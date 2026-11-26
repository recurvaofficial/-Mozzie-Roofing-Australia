import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  CloudRain,
  Clock,
  Home,
  Wrench,
  Layers,
  Hammer,
  Paintbrush,
  Sparkles,
  CalendarCheck,
  FileText,
  CheckCircle2,
  Plus,
  Minus,
  Star,
  Zap,
  X,
} from 'lucide-react';

// Clearly marked placeholders for business details
const PHONE_DISPLAY = '+44 0000 000000';
const PHONE_HREF = 'tel:+440000000000';
const EMAIL_PLACEHOLDER = 'hello@profix-placeholder.co.uk';
const HOURS_PLACEHOLDER = 'Mon–Sat 8am–6pm';

const STATS = [
  { value: 'XX+', label: 'YEARS EXPERIENCE' },
  { value: 'XXX+', label: 'ROOFS COMPLETED' },
  { value: 'X.X/5', label: 'CLIENT RATING' },
  { value: '100%', label: 'SATISFACTION FOCUS' },
];

const WHY_CHOOSE_US = [
  {
    title: 'Qualified & insured',
    desc: 'Every project is carried out by experienced UK roofing and building specialists.',
    icon: ShieldCheck,
    badgeBg: 'bg-amber-500',
    image:
      'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80',
    stagger: 'md:mt-0',
  },
  {
    title: 'Built for UK weather',
    desc: 'Durable materials and proven systems engineered to withstand heavy rain, wind, and frost.',
    icon: CloudRain,
    badgeBg: 'bg-sky-500',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
    stagger: 'md:mt-14',
  },
  {
    title: 'Respect for your time',
    desc: 'Clear schedules, punctual crews, and a tidy site from start to finish.',
    icon: Clock,
    badgeBg: 'bg-violet-500',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
    stagger: 'md:mt-0',
  },
  {
    title: 'Your home, protected',
    desc: 'We treat every property with care, backed by clear workmanship guarantees.',
    icon: Home,
    badgeBg: 'bg-emerald-500',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    stagger: 'md:mt-14',
  },
];

const SERVICES = [
  {
    title: 'Roof repair & replacement',
    desc: 'Resolve leaks, slipped tiles, flashing issues, and full roof replacements with lasting craft.',
    icon: Wrench,
    badgeBg: 'bg-emerald-500',
    image:
      'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80',
    featured: false,
    colClass: 'md:mt-16',
  },
  {
    title: 'Flat roofing',
    desc: 'High-performance EPDM, GRP fibreglass, and felt flat roofing built for extensions and garages.',
    icon: Layers,
    badgeBg: 'bg-sky-500',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
    featured: true,
    colClass: 'md:mt-0',
  },
  {
    title: 'Tiled roofs',
    desc: 'Traditional clay, concrete, and slate pitched roofs installed and restored to perfection.',
    icon: Home,
    badgeBg: 'bg-amber-500',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
    featured: false,
    colClass: 'md:mt-6',
  },
  {
    title: 'Building work',
    desc: 'Reliable structural repairs, brickwork, extensions, and general residential building services.',
    icon: Hammer,
    badgeBg: 'bg-sky-500',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
    featured: false,
    colClass: 'md:mt-0',
  },
  {
    title: 'Painting & decorating',
    desc: 'Clean interior and exterior finishes that refresh, protect, and elevate your property.',
    icon: Paintbrush,
    badgeBg: 'bg-violet-500',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=80',
    featured: false,
    colClass: 'md:mt-12',
  },
  {
    title: 'Interior refits',
    desc: 'Thoughtful plastering, carpentry, and full room refits tailored to modern living.',
    icon: Sparkles,
    badgeBg: 'bg-emerald-500',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    featured: false,
    colClass: 'md:mt-20',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Book your free quote',
    desc: 'Get in touch online or by phone. We arrange a convenient time to visit your property.',
    icon: CalendarCheck,
    tint: 'bg-sky-50',
    accent: 'text-sky-500',
    badgeBg: 'bg-sky-500',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80',
    timeline: 'Week 1',
  },
  {
    num: '02',
    title: 'Receive a clear estimate',
    desc: 'We inspect your roof or build project and provide an itemised, no-obligation quote.',
    icon: FileText,
    tint: 'bg-violet-50',
    accent: 'text-violet-500',
    badgeBg: 'bg-violet-500',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
    timeline: 'Week 2',
  },
  {
    num: '03',
    title: 'Enjoy expert completion',
    desc: 'Our team completes the work safely, cleanly, and to the highest standard.',
    icon: CheckCircle2,
    tint: 'bg-amber-50',
    accent: 'text-amber-500',
    badgeBg: 'bg-amber-500',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    timeline: 'Ready Roof',
  },
];

const PLACEHOLDER_REVIEWS = [
  {
    initials: 'JM',
    name: 'Placeholder Review — J.M.',
    location: 'UK Homeowner',
    quote:
      'Placeholder testimonial: Replace with a real customer review describing punctuality, tidy workmanship, and roof quality.',
    rating: '5.0',
  },
  {
    initials: 'SC',
    name: 'Placeholder Review — S.C.',
    location: 'UK Homeowner',
    quote:
      'Placeholder testimonial: Replace with a real customer review highlighting flat roofing or tiled roof replacement.',
    rating: '5.0',
  },
  {
    initials: 'DK',
    name: 'Placeholder Review — D.K.',
    location: 'UK Homeowner',
    quote:
      'Placeholder testimonial: Replace with a real customer review covering building work, decorating, or interior refits.',
    rating: '5.0',
  },
];

const FAQS = [
  {
    q: 'How much does a roof repair or replacement cost?',
    a: 'Costs depend on roof size, access, materials, and any underlying timber or felt repairs. After a site visit, we provide a clear, itemised written quote with no hidden fees.',
  },
  {
    q: 'How long does a typical roofing project take?',
    a: 'Minor repairs are often completed in a single day. Full roof replacements or flat roof installations typically take 2 to 5 days depending on weather and scope.',
  },
  {
    q: 'Do you handle both pitched tiled roofs and flat roofs?',
    a: 'Yes. We work on clay, concrete, and slate pitched roofs as well as modern flat roofing systems including EPDM, GRP fibreglass, and felt.',
  },
  {
    q: 'Can you also take care of building work and interior refits?',
    a: 'Yes. Alongside roofing, ProFix Roofing & Build Ltd carries out general building work, painting and decorating, and full interior refits.',
  },
  {
    q: 'Are your quotes free and without obligation?',
    a: 'Yes. All site visits and written estimates are completely free with no pressure to proceed.',
  },
];

function PillButton({ children, onClick, href, variant = 'amber', className = '' }) {
  const base =
    'inline-flex items-center gap-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer';
  const styles =
    variant === 'amber'
      ? 'bg-[#F5A524] hover:bg-[#e09316] text-[#0B1F3A] pl-5 pr-1.5 py-1.5 shadow-lg shadow-amber-500/20'
      : 'bg-[#0B1F3A] hover:bg-[#132f57] text-white px-5 py-3 border border-white/15';

  const content = (
    <>
      <span>{children}</span>
      {variant === 'amber' && (
        <span className="w-8 h-8 rounded-full bg-[#0B1F3A] text-white flex items-center justify-center shrink-0">
          <ArrowRight className="w-4 h-4" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    service: 'Roof repair & replacement',
    message: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openQuoteModal = (serviceName) => {
    if (serviceName) {
      setForm((prev) => ({ ...prev, service: serviceName }));
    }
    setSubmitted(false);
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.';
    if (!form.address.trim()) nextErrors.address = 'Please enter your postcode or address.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1F3A] text-[#0B1F3A] pb-20 md:pb-0">
      {/* 1. TRANSPARENT NAV + HERO */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#0B1F3A] via-[#173d7a] to-[#2F6FED] text-white">
        <nav className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="ProFix Roofing & Build Ltd"
              className="h-11 w-auto rounded-lg bg-[#F4F6EE] p-1"
            />
          </a>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90">
            <a href="#top" className="hover:text-[#F5A524] transition-colors">
              Home
            </a>
            <a href="#why-us" className="hover:text-[#F5A524] transition-colors">
              Why Us
            </a>
            <a href="#services" className="hover:text-[#F5A524] transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-[#F5A524] transition-colors">
              Our Process
            </a>
            <a href="#reviews" className="hover:text-[#F5A524] transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#F5A524] transition-colors">
              FAQs
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <PillButton href={PHONE_HREF} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F5A524]" />
                {PHONE_DISPLAY}
              </span>
            </PillButton>
            <PillButton onClick={() => openQuoteModal()}>Get a free quote</PillButton>
          </div>
        </nav>

        <div id="top" className="relative z-10 max-w-5xl mx-auto px-5 pt-10 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 mb-4">
            ProFix Roofing &amp; Build Ltd • UK
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight uppercase">
            Your Roof. Your Home. Perfected.
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-white/85 leading-relaxed">
            Reliable roofing, flat roofs, tiled roofs, building work, and interior refits across the
            UK. Honest quotes and lasting craftsmanship—every time.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillButton onClick={() => openQuoteModal()}>Get a free quote</PillButton>
            <PillButton href={PHONE_HREF} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F5A524]" />
                {PHONE_DISPLAY}
              </span>
            </PillButton>
          </div>
        </div>

        {/* Roof photo rising from bottom edge */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 mt-4">
          <div className="relative rounded-t-[36px] overflow-hidden shadow-2xl border-t border-x border-white/15">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
              alt="Residential pitched roof"
              className="w-full h-[260px] sm:h-[360px] md:h-[420px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/20 to-transparent" />
          </div>
        </div>
      </header>

      {/* 2. STATS STRIP + WHY CHOOSE US */}
      <section className="bg-[#0B1F3A] text-white py-10 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="reveal">
              <div className="font-display text-4xl sm:text-5xl text-white">{stat.value}</div>
              <div className="mt-1 text-[11px] font-semibold tracking-widest text-white/70 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="why-us" className="bg-white rounded-[40px] mx-2 sm:mx-4 px-5 sm:px-10 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6FED]">
              The ProFix Difference
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
              Roofing Expertise, Without The Runaround.
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">
              A straightforward, dependable approach to every roof and building project we take on.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`reveal card-lift bg-[#F4F6EE] rounded-3xl p-4 flex flex-col ${item.stagger}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${item.badgeBg} text-white flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover rounded-2xl mt-auto"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center reveal">
            <PillButton onClick={() => openQuoteModal()}>Get a free quote</PillButton>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (6 CARDS IN STAGGERED MOSAIC) */}
      <section
        id="services"
        className="bg-[#F4F6EE] rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6FED]">
              What We Do
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
              Every Property Deserves A Solid Roof.
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">
              Complete roofing, building, and interior solutions for homeowners across the UK.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={`reveal card-lift rounded-3xl overflow-hidden ${svc.colClass} ${
                    svc.featured
                      ? 'bg-[#F5A524] text-[#0B1F3A] shadow-xl shadow-amber-500/20'
                      : 'bg-white text-[#0B1F3A]'
                  }`}
                >
                  <div className="relative p-3 pb-0">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-56 object-cover rounded-2xl"
                    />
                    <div
                      className={`absolute top-6 right-6 w-10 h-10 rounded-xl ${svc.badgeBg} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {svc.featured && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <PillButton
                          onClick={() => openQuoteModal(svc.title)}
                          variant="dark"
                          className="shadow-xl"
                        >
                          <span className="inline-flex items-center gap-2">
                            Book Now <ArrowRight className="w-4 h-4 text-[#F5A524]" />
                          </span>
                        </PillButton>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl">{svc.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        svc.featured ? 'text-[#0B1F3A]/85' : 'text-slate-600'
                      }`}
                    >
                      {svc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROCESS (3 TINTED CARDS + TIMELINE RULER) */}
      <section
        id="process"
        className="bg-white rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6FED]">
              A Simpler Process
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
              Getting A New Roof Has Never Been Easier.
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">
              No pressure. No confusing jargon. Just a clear path to a protected home.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="reveal flex flex-col">
                  <div className={`card-lift ${step.tint} rounded-3xl p-5 flex-1 flex flex-col`}>
                    <div className="flex items-start justify-between mb-2">
                      <span
                        className={`font-display text-6xl leading-none outlined-num ${step.accent}`}
                      >
                        {step.num}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl ${step.badgeBg} text-white flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-48 object-cover rounded-2xl mb-5"
                    />
                    <h3 className="font-bold text-lg text-[#0B1F3A]">{step.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Timeline ruler */}
                  <div className="mt-5 px-2">
                    <div className="text-xs font-semibold text-[#0B1F3A] mb-2">{step.timeline}</div>
                    <div className="flex items-center justify-between">
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-0.5 rounded-full ${
                            idx === 0 ? 'h-4 bg-[#2F6FED]' : 'h-2 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS (PLACEHOLDER REVIEWS WITH INITIALS AVATARS) */}
      <section
        id="reviews"
        className="bg-[#F4F6EE] rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6FED]">
                From Your Neighbours
              </p>
              <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
                Trust Is Earned One Roof At A Time.
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-md">
                Placeholder review cards below — replace with verified customer feedback before
                launch.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 bg-[#0B1F3A] text-white px-4 py-2.5 rounded-full self-start">
              <Star className="w-4 h-4 text-[#F5A524] fill-[#F5A524]" />
              <span className="text-sm font-semibold">X.X / 5 Placeholder Rating</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLACEHOLDER_REVIEWS.map((rev) => (
              <div
                key={rev.initials}
                className="reveal card-lift bg-white rounded-3xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-5xl text-slate-300 leading-none">“</span>
                  <p className="mt-2 text-slate-700 text-sm sm:text-base leading-relaxed">
                    {rev.quote}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0B1F3A] text-white font-bold text-sm flex items-center justify-center">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#0B1F3A]">{rev.name}</div>
                      <div className="text-xs text-slate-500">{rev.location}</div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 bg-[#F4F6EE] px-2.5 py-1 rounded-full text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 text-[#F5A524] fill-[#F5A524]" />
                    {rev.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ (TWO COLUMNS, 5 QUESTIONS, ACCORDION) */}
      <section
        id="faq"
        className="bg-white rounded-[40px] mx-2 sm:mx-4 mt-4 px-5 sm:px-10 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6FED]">
              Clarity First
            </p>
            <h2 className="font-display text-4xl sm:text-6xl mt-3 uppercase">
              Questions, Answered.
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Planning a roofing or building project can feel overwhelming. Here are the questions
              homeowners ask us most.
            </p>
            <img
              src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80"
              alt="Roofer inspecting tiles"
              className="mt-8 w-full h-64 object-cover rounded-3xl"
            />
          </div>

          <div className="lg:col-span-7 space-y-3 reveal">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-[#F4F6EE] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-semibold text-[#0B1F3A] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="w-8 h-8 rounded-lg bg-[#F5A524] text-[#0B1F3A] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="relative bg-gradient-to-b from-[#0B1F3A] via-[#173d7a] to-[#2F6FED] text-white pt-20 pb-12 px-5 text-center">
        <div className="max-w-3xl mx-auto reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Your Roof. Our Craft.
          </p>
          <h2 className="font-display text-5xl sm:text-7xl mt-3 uppercase leading-[0.95]">
            Ready To Protect Your Home?
          </h2>
          <p className="mt-4 text-white/85 text-sm sm:text-base max-w-xl mx-auto">
            Request your free, no-obligation quote today from experienced UK roofing and building
            specialists.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillButton onClick={() => openQuoteModal()}>Get a free quote</PillButton>
            <PillButton href={PHONE_HREF} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F5A524]" />
                {PHONE_DISPLAY}
              </span>
            </PillButton>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-white/90">Qualified &amp; insured</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-violet-500 text-white flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-white/90">Free, no-pressure quote</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-white/90">Fast response times</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER WITH ROOF PHOTO FADING INTO NAVY */}
      <footer className="bg-[#0B1F3A] text-white">
        <div className="relative h-56 sm:h-72 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
            alt="Tiled roof"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2F6FED]/30 via-[#0B1F3A]/60 to-[#0B1F3A]" />
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-10">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/10">
            <div className="max-w-xs">
              <img
                src="/logo.png"
                alt="ProFix Roofing & Build Ltd"
                className="h-11 w-auto rounded-lg bg-[#F4F6EE] p-1"
              />
              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                ProFix Roofing &amp; Build Ltd — trusted UK roofing, building, and interior refit
                specialists.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-white/80 items-start">
              <a href="#top" className="hover:text-[#F5A524]">
                Home
              </a>
              <a href="#services" className="hover:text-[#F5A524]">
                Services
              </a>
              <a href="#why-us" className="hover:text-[#F5A524]">
                Why Us
              </a>
              <a href="#reviews" className="hover:text-[#F5A524]">
                Reviews
              </a>
              <a href="#faq" className="hover:text-[#F5A524]">
                FAQs
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <span>© {new Date().getFullYear()} ProFix Roofing &amp; Build Ltd. All rights reserved.</span>
            <span>
              {HOURS_PLACEHOLDER} • {PHONE_DISPLAY} • {EMAIL_PLACEHOLDER}
            </span>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE CALL / FREE QUOTE BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B1F3A]/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3">
        <a
          href={PHONE_HREF}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white py-3 text-sm font-semibold"
        >
          <Phone className="w-4 h-4 text-[#F5A524]" />
          Call Now
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5A524] text-[#0B1F3A] py-3 text-sm font-semibold"
        >
          Free Quote
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* QUOTE MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1F3A]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F4F6EE] flex items-center justify-center text-[#0B1F3A] hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl uppercase text-[#0B1F3A]">Quote Request Ready</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you, {form.name}. This is a frontend-only preview—no data was transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 rounded-full bg-[#0B1F3A] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-3xl uppercase text-[#0B1F3A]">Get A Free Quote</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Tell us about your roofing or building project.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FED]"
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FED]"
                        placeholder={PHONE_DISPLAY}
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                        Postcode / Address *
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FED]"
                        placeholder="e.g. SW1A 1AA"
                      />
                      {errors.address && (
                        <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      Service Needed
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2F6FED]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FED]"
                      placeholder="Briefly describe the work..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#F5A524] hover:bg-[#e09316] text-[#0B1F3A] font-semibold py-3 text-sm transition-colors cursor-pointer"
                  >
                    Request Free Quote
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
