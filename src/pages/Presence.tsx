import { motion, AnimatePresence } from 'motion/react';
import SEO from '../components/SEO';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { User, Play, X } from 'lucide-react';
import Parallax from '../components/Parallax';
import { useScrollLock } from '../lib/useScrollLock';
import { type Work, works } from '../data/presence';

const categories = [
  {
    name: 'All',
    explainer: 'The work you can look at. Shoots in stills, and films that move.'
  },
  {
    name: 'Sightlines',
    explainer: 'Full shoots you can step into. Tap a cover and the whole set opens up.'
  },
  {
    name: 'Stories in Motion',
    explainer: 'Short films I’ve directed, edited, or ended up in.'
  }
];


function WorkModal({ work, onClose }: { work: Work; onClose: () => void }) {
  const [zoom, setZoom] = useState<string | null>(null);

  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoom) setZoom(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, zoom]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[90] bg-brand-bg/98 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="fixed top-6 right-6 md:top-10 md:right-10 p-3 opacity-50 hover:opacity-100 transition-opacity z-20"
      >
        <X size={22} strokeWidth={1.2} />
      </button>

      <div className="max-w-5xl mx-auto px-6 md:px-10 py-24 md:py-28" onClick={(e) => e.stopPropagation()}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold opacity-40 mb-5">{work.category}</p>
          <h1 className="text-4xl md:text-5xl font-serif leading-tight mb-3">{work.title}</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-brand-accent mb-6">{work.roles}</p>
          <p className="font-serif italic text-xl md:text-2xl leading-snug opacity-75 mb-6">{work.verdict}</p>
          <p className="text-lg font-light leading-relaxed opacity-80 max-w-2xl mb-10">{work.description}</p>
          <div className="w-16 border-t border-brand-accent/40 mb-12" />

          {work.kind === 'series' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {work.clips!.map(c => (
                <figure key={c.src} className="min-w-0">
                  <div className={`${c.wide ? 'aspect-video' : 'aspect-[9/16]'} overflow-hidden bg-brand-ink/5`}>
                    <video src={c.src} poster={c.poster} controls playsInline preload="none" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="mt-2 text-[10px] uppercase tracking-[0.2em] opacity-60">{c.title}</figcaption>
                </figure>
              ))}
            </div>
          ) : work.kind === 'film' ? (
            <div className={`${work.wide ? 'aspect-video max-w-4xl' : 'aspect-[9/16] max-h-[80vh]'} mx-auto overflow-hidden bg-brand-ink/5`}>
              <video
                src={work.video}
                poster={work.poster}
                controls
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
              {work.gallery!.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setZoom(src)}
                  className="block w-full overflow-hidden bg-brand-ink/5 group/photo"
                >
                  <img
                    src={src}
                    loading="lazy"
                    alt={`${work.title}, frame ${i + 1}`}
                    className="w-full opacity-90 group-hover/photo:opacity-100 group-hover/photo:scale-[1.03] transition-all duration-700 ease-out"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] bg-brand-ink/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
            onClick={(e) => { e.stopPropagation(); setZoom(null); }}
          >
            <img src={zoom} alt="" className="max-w-full max-h-full object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Presence() {
  // Same as Experiments: the open work lives in the URL so a gallery or film
  // can be linked to directly. An unknown slug falls back to the index.
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const openWork = slug ? works.find(w => w.slug === slug) ?? null : null;

  const filtered = activeCategory === 'All'
    ? works
    : works.filter(w => w.category === activeCategory);

  const currentExplainer = categories.find(c => c.name === activeCategory)?.explainer;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12">
      <SEO
        title={openWork ? openWork.title : 'Presence'}
        description={openWork?.description}
        image={openWork ? `/media/share/presence-${openWork.slug}.jpg` : undefined}
      />

      <header className="mb-20 md:mb-40 max-w-2xl relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute -left-16 -top-10 pointer-events-none"
        >
          <User size={140} strokeWidth={0.5} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-serif mb-8 md:mb-12 leading-tight tracking-tight"
        >
          Presence
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="flex flex-wrap gap-x-6 gap-y-1 md:gap-10 mb-10 md:mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`
                py-2 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-500
                ${activeCategory === cat.name ? 'opacity-100 italic underline underline-offset-8' : 'opacity-30 hover:opacity-100'}
              `}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.p
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8 }}
            className="text-brand-muted text-lg font-light leading-relaxed min-h-[3em]"
          >
            {currentExplainer}
          </motion.p>
        </AnimatePresence>
      </header>

      <div className="flex flex-col space-y-16 md:space-y-28 lg:space-y-40 pb-24 md:pb-40">
        <AnimatePresence mode="popLayout">
          {filtered.map((work, idx) => (
            <motion.div
              key={work.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => navigate(`/presence/${work.slug}`)}
              className={`
                relative group cursor-pointer
                ${work.size === 'large' ? 'w-full md:w-4/5' : 'w-full md:w-2/3 lg:w-3/5'}
                ${idx % 2 === 0 ? 'mr-auto' : 'ml-auto'}
              `}
            >
              <Parallax offset={idx % 2 === 0 ? 30 : -30}>
                <div className="aspect-[3/4] overflow-hidden mb-8 md:mb-12 bg-brand-ink/5 relative">
                  <img
                    src={work.hero}
                    alt={work.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                  />

                  <div className="absolute inset-0 bg-brand-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-8 md:p-12 text-white pointer-events-none">
                    <p className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-2 opacity-70">
                      {work.kind === 'film' ? 'Play film' : work.kind === 'series' ? `Watch the series · ${work.clips!.length} films` : `View gallery · ${work.gallery!.length} photos`}
                    </p>
                    <h3 className="text-3xl md:text-4xl font-serif italic">{work.title}</h3>
                  </div>

                  {work.kind !== 'gallery' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 rounded-full bg-brand-bg/80 backdrop-blur-sm flex items-center justify-center text-brand-ink group-hover:scale-110 transition-transform duration-500">
                        <Play size={20} strokeWidth={1.5} className="translate-x-[1px]" />
                      </div>
                    </div>
                  )}
                </div>
              </Parallax>

              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-4">
                <h3 className="text-2xl md:text-3xl font-serif group-hover:italic transition-all duration-500">{work.title}</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 font-medium">{work.roles}</p>
              </div>
              <p className="font-serif italic text-lg md:text-xl leading-snug opacity-70 mt-3">{work.verdict}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {openWork && <WorkModal work={openWork} onClose={() => navigate('/presence')} />}
      </AnimatePresence>
    </div>
  );
}
