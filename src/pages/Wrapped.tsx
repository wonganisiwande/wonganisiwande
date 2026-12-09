import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import SEO from '../components/SEO';
import Seal from '../components/Seal';
import BrandLoop from '../components/BrandLoop';
import { WRAPPED as W } from '../data/wrapped';

// 2026 Wrapped. A run of "slides" down one page, alternating Bone and Ink like
// the pages of a year-end issue. Numbers count up once when they arrive.
// Content lives in src/data/wrapped.ts.

const ease = [0.22, 1, 0.36, 1] as const;
const fmt = (n: number) => n.toLocaleString('en-GB');

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt(value)}
      {suffix}
    </span>
  );
}

function Label({ children, invert = false }: { children: ReactNode; invert?: boolean }) {
  return (
    <p className={`text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-semibold mb-6 md:mb-8 ${invert ? 'text-brand-accent' : 'opacity-40'}`}>
      {children}
    </p>
  );
}

// One slide. `invert` flips it to Ink on Bone (or Bone on Ink in dark mode).
function Slide({ children, invert = false, className = '' }: { children: ReactNode; invert?: boolean; className?: string }) {
  return (
    <section
      className={`relative -mx-4 md:-mx-8 px-6 md:px-16 lg:px-24 py-20 md:py-28 ${
        invert ? 'bg-brand-ink text-brand-bg' : ''
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease }}
        className="max-w-6xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  );
}

function More({ to, label, invert = false }: { to: string; label: string; invert?: boolean }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3 mt-8 py-2 text-[11px] uppercase tracking-[0.25em] font-medium ${
        invert ? 'opacity-70 hover:opacity-100' : 'opacity-60 hover:opacity-100'
      } transition-opacity`}
    >
      <span>{label}</span>
      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
    </Link>
  );
}

export default function Wrapped() {
  return (
    <div className="max-w-none">
      <SEO title={W.title} description={W.description} image={`/media/share/wrapped-${W.year}.jpg`} />

      {/* Cover */}
      <section className="relative -mx-4 md:-mx-8 min-h-[calc(100svh-6rem)] md:min-h-[calc(100vh-8rem)] flex items-end overflow-hidden">
        <img src={W.cover} alt="Wongani Siwande" className="absolute inset-0 w-full h-full object-cover object-[50%_25%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.2 }}
          className="relative w-full max-w-6xl mx-auto px-6 md:px-16 lg:px-24 pb-16 md:pb-24 text-[#F6F3EE]"
        >
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] font-semibold text-brand-accent mb-5">Wrapped</p>
          <h1 className="font-serif leading-[0.85] tracking-tight text-[28vw] md:text-[16rem] mb-6">{W.year}</h1>
          <p className="max-w-xl text-lg md:text-2xl font-light leading-relaxed opacity-90">{W.intro}</p>
        </motion.div>
      </section>

      {/* Firsts */}
      <Slide>
        <Label>A year of firsts</Label>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 md:gap-y-14">
          {W.firsts.map((f, i) => (
            <li key={i} className="border-t border-brand-ink/15 pt-6">
              <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-accent mb-3">{f.label}</p>
              <p className="font-serif text-3xl md:text-5xl leading-tight">{f.text}</p>
            </li>
          ))}
        </ol>
      </Slide>

      {/* Numbers */}
      <Slide invert>
        <Label invert>The year in numbers</Label>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-12 gap-y-12 md:gap-y-16">
          {W.numbers.map(s => (
            <div key={s.label} className="min-w-0">
              <p className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none mb-3">
                <CountUp to={s.n} suffix={s.suffix} />
              </p>
              <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] font-semibold mb-2">{s.label}</p>
              <p className="text-sm font-light leading-relaxed opacity-60 max-w-xs">{s.note}</p>
            </div>
          ))}
        </div>
      </Slide>

      {/* Reach */}
      <Slide>
        <Label>The ones that travelled</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16">
          {W.reach.map(r => (
            <div key={r.label}>
              <p className="font-serif text-6xl md:text-8xl lg:text-9xl leading-none mb-4">
                <CountUp to={r.n} />
              </p>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-3">{r.label}</p>
              <p className="text-base md:text-lg font-light leading-relaxed opacity-65 max-w-md">{r.note}</p>
            </div>
          ))}
        </div>
      </Slide>

      {/* The glove */}
      <Slide invert>
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16 items-center">
          <div className="aspect-[3/4] overflow-hidden bg-brand-bg/10 max-w-sm w-full mx-auto md:mx-0">
            <img src={W.glove.image} alt="The glove on the Denim Chill runway" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <Label invert>Signature object</Label>
            <h2 className="font-serif text-5xl md:text-7xl leading-none mb-6">{W.glove.title}</h2>
            <p className="text-lg md:text-xl font-light leading-relaxed opacity-85 mb-8 max-w-xl">{W.glove.text}</p>
            <ol className="space-y-4">
              {W.glove.moves.map((m, i) => (
                <li key={i} className="flex gap-5 items-baseline border-t border-brand-bg/15 pt-4">
                  <span className="font-serif text-brand-accent text-lg tabular-nums">0{i + 1}</span>
                  <span className="text-base md:text-lg font-light leading-relaxed">{m}</span>
                </li>
              ))}
            </ol>
            <More to={W.glove.link.to} label={W.glove.link.label} invert />
          </div>
        </div>
      </Slide>

      {/* Awards */}
      <Slide>
        <Label>The 2026 awards, as judged by me</Label>
        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar gap-6 md:gap-10 md:grid-cols-3 -mx-6 px-6 md:mx-0 md:px-0 scroll-px-6">
          {W.awards.map(a => (
            <Link key={a.title} to={a.to} className="group shrink-0 w-[78%] sm:w-[55%] md:w-auto snap-start">
              <div className="aspect-[3/4] overflow-hidden bg-brand-ink/5 mb-5">
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-accent mb-2">{a.kicker}</p>
              <p className="font-serif text-2xl md:text-3xl mb-2 group-hover:italic transition-all duration-500">{a.title}</p>
              <p className="text-sm md:text-base font-light leading-relaxed opacity-65">{a.text}</p>
            </Link>
          ))}
        </div>
      </Slide>

      {/* Month by month */}
      <Slide invert>
        <Label invert>Month by month</Label>
        <ol className="divide-y divide-brand-bg/15 border-y border-brand-bg/15">
          {W.months.map(m => (
            <li key={m.m} className="grid grid-cols-[6.5rem_minmax(0,1fr)] md:grid-cols-[12rem_minmax(0,1fr)] gap-4 md:gap-10 py-5 md:py-6 items-baseline">
              <span className="font-serif text-xl md:text-3xl">{m.m}</span>
              <span className="text-base md:text-lg font-light leading-relaxed opacity-85">{m.text}</span>
            </li>
          ))}
        </ol>
      </Slide>

      {/* The nomination */}
      <Slide>
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 md:gap-16 items-center">
          <div className="min-w-0 order-2 md:order-1">
            <Label>The nomination</Label>
            <p className="font-serif text-7xl md:text-9xl leading-none mb-6">{W.nomination.big}</p>
            <p className="text-lg md:text-xl font-light leading-relaxed opacity-80 mb-6 max-w-xl">{W.nomination.text}</p>
            <p className="font-serif italic text-2xl md:text-3xl leading-snug">{W.nomination.quote}</p>
            <More to={W.nomination.link.to} label={W.nomination.link.label} />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-brand-ink/5 max-w-sm w-full mx-auto md:mx-0 order-1 md:order-2">
            <img src={W.nomination.image} alt="Wongani Siwande" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </Slide>

      {/* Giving back */}
      <Slide invert>
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16 items-center">
          <div className="aspect-[3/4] overflow-hidden bg-brand-bg/10 max-w-sm w-full mx-auto md:mx-0">
            <img src={W.giving.image} alt="A doctor at the Queen Elizabeth Central Hospital dialysis ward" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <Label invert>Giving back</Label>
            <p className="font-serif text-6xl md:text-8xl leading-none mb-2">
              {W.giving.from} <span className="text-brand-accent">→</span> {W.giving.to}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">dialysis beds</p>
            <p className="text-lg md:text-xl font-light leading-relaxed opacity-85 max-w-xl">{W.giving.text}</p>
            <More to={W.giving.link.to} label={W.giving.link.label} invert />
          </div>
        </div>
      </Slide>

      {/* People */}
      <Slide>
        <Label>The people who said yes</Label>
        <p className="font-serif italic text-2xl md:text-4xl leading-snug max-w-3xl mb-10 md:mb-14">{W.peopleLine}</p>
        <ul className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-3 md:gap-y-4">
          {W.people.map(p => (
            <li key={p} className="font-serif text-xl md:text-3xl leading-tight">
              {p}
            </li>
          ))}
        </ul>
      </Slide>

      {/* Brands */}
      <div className="-mx-4 md:-mx-8 border-t border-brand-ink/5">
        <BrandLoop />
      </div>

      {/* Closer */}
      <Slide invert className="text-center">
        <div className="flex justify-center mb-10">
          <Seal size={64} className="text-brand-bg" title="Wongani Siwande" />
        </div>
        <p className="font-serif text-2xl md:text-4xl leading-snug max-w-3xl mx-auto mb-8 opacity-90">“{W.closer}”</p>
        <p className="font-serif italic text-5xl md:text-8xl leading-none mb-12">{W.signoff}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border border-brand-bg/30 hover:border-brand-bg px-8 py-4 text-[11px] uppercase tracking-[0.25em] font-semibold transition-colors duration-500"
          >
            <span>Work with me in 2027</span>
            <ArrowRight size={14} />
          </Link>
          <Link to="/contents" className="py-3 text-[11px] uppercase tracking-[0.25em] opacity-60 hover:opacity-100 transition-opacity">
            Everything from this year
          </Link>
        </div>
      </Slide>
    </div>
  );
}
