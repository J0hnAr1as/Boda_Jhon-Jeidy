'use client';

// Image URLs — using beautiful Unsplash wedding photos
// You can replace these with your own photos or the AI-generated ones
const IMAGES = {
  hero:     'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85&fit=crop',
  storyMet: 'https://images.unsplash.com/photo-1529635952413-cfe9d8b59b08?w=800&q=85&fit=crop',
  storyTravel: 'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?w=800&q=85&fit=crop',
  storyProposal: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=85&fit=crop',
  weddingDay: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=85&fit=crop',
  gallery1: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=85&fit=crop',
<<<<<<< HEAD
  gallery2: 'https://jhonjeidy15.s3.us-east-2.amazonaws.com/WhatsApp+Image+2026-11-29+at+20.32.42.jpeg',
=======
  gallery2: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=85&fit=crop',
>>>>>>> f0e037aab7f5a5be10cea432a0959e4a7c791920
  gallery3: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85&fit=crop',
  gallery4: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=85&fit=crop',
  gallery5: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=800&q=85&fit=crop',
  gallery6: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=85&fit=crop',
};

<<<<<<< HEAD
import React, { useState, useEffect, useRef, useCallback,startTransition } from 'react';
=======
import React, { useState, useEffect, useRef, useCallback } from 'react';
>>>>>>> f0e037aab7f5a5be10cea432a0959e4a7c791920
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Clock, Heart, ChevronDown, X, Menu,
  Music, VolumeX, Volume2, ChevronLeft, ChevronRight,
  Send, Gift, Smartphone, Building2, Church, Star,
  Calendar, Users, MessageSquare, ExternalLink
} from 'lucide-react';

// ============================================================
// TYPES
// ============================================================
interface Message {
  id: string;
  name: string;
  text: string;
  date: string;
}

interface TimelineItem {
  year: string;
  title: string;
  desc: string;
  img: string;
  icon: string;
}

interface ScheduleItem {
  time: string;
  title: string;
  icon: React.ReactNode;
}

// ============================================================
// UTILS
// ============================================================
<<<<<<< HEAD

function useCountdown(targetDate: Date) {
  // 1. Estado inicial determinístico (sin llamar a new Date() durante el render)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const targetTime = targetDate.getTime();

  useEffect(() => {
    const calculate = () => {
      const now = new Date().getTime();
      const diff = targetTime - now;
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    // 2. Primer cálculo solo en el cliente tras montar el componente
    startTransition(() => {
      setTimeLeft(calculate());
    });

    const interval = setInterval(() => {
      const next = calculate();
      startTransition(() => {
        setTimeLeft(next);
      });

      if (next.days === 0 && next.hours === 0 && next.minutes === 0 && next.seconds === 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  return timeLeft;
}


=======
function useCountdown(targetDate: Date) {
  const calculate = () => {
    const now = new Date().getTime();
    const diff = targetDate.getTime() - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };
  const [time, setTime] = useState(calculate);
  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  });
  return time;
}

>>>>>>> f0e037aab7f5a5be10cea432a0959e4a7c791920
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

// ============================================================
// NAV
// ============================================================
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Inicio',       href: '#hero' },
    { label: 'Nuestra Historia', href: '#historia' },
    { label: 'Ceremonia',    href: '#ceremonia' },
    { label: 'Galería',      href: '#galeria' },
    { label: 'RSVP',         href: '#rsvp' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 32px',
        background: scrolled ? 'rgba(44, 36, 21, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'all 0.4s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.6rem', color: '#E8D5B0' }}>
        J &amp; J
      </span>

      {/* Desktop */}
      <div style={{ display: 'flex', gap: '32px' }} className="hidden md:flex">
        {links.map(l => (
          <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E8D5B0' }}
        className="flex md:hidden"
        aria-label="Menú"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(44, 36, 21, 0.95)',
              backdropFilter: 'blur(20px)',
              padding: '24px 32px',
              display: 'flex', flexDirection: 'column', gap: '20px',
            }}
          >
            {links.map(l => (
              <a
                key={l.href} href={l.href} className="nav-link"
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: '0.9rem' }}
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  const weddingDate = new Date('2026-12-26T19:00:00-05:00');
  const { days, hours, minutes, seconds } = useCountdown(weddingDate);

  const CountBox = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      className="countdown-box"
      whileHover={{ scale: 1.05 }}
    >
      <span className="countdown-number">{String(value).padStart(2, '0')}</span>
      <span className="countdown-label">{label}</span>
    </motion.div>
  );

  return (
    <section
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Gradient Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, #1A110A 0%, #2C2415 30%, #3D3020 60%, #1A110A 100%)',
      }} />
      {/* Pattern Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(ellipse at 30% 30%, rgba(201,169,110,0.15) 0%, transparent 50%),
                          radial-gradient(ellipse at 70% 70%, rgba(92,122,106,0.1) 0%, transparent 50%)`,
      }} />
      {/* Couple Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${IMAGES.hero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 20%',
        opacity: 0.35,
      }} />
      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
        background: 'linear-gradient(to top, #F9F5EF, transparent)',
      }} />

      {/* Floating petals */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 8 + (i % 3) * 4,
            height: 8 + (i % 3) * 4,
            borderRadius: '50% 50% 50% 0',
            background: `rgba(201,169,110,${0.1 + (i % 4) * 0.1})`,
            left: `${10 + i * 11}%`,
            top: `${15 + (i % 5) * 15}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 15, -15, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px', maxWidth: '900px' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            color: 'var(--gold-light)',
            marginBottom: '12px',
            letterSpacing: '0.05em',
          }}
        >
          Nos Casamos
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(4rem, 14vw, 9rem)',
            fontWeight: 300,
            lineHeight: 1,
            color: 'white',
            letterSpacing: '-0.01em',
            marginBottom: '8px',
          }}
        >
          Jhon
          <span style={{ display: 'block', color: 'var(--gold-light)', fontSize: '0.6em', fontStyle: 'italic' }}>
            &amp;
          </span>
          Jeidy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(0.75rem, 2vw, 0.95rem)',
            fontWeight: 400,
            letterSpacing: '0.3em',
            color: 'rgba(255,255,255,0.7)',
            textTransform: 'uppercase',
            marginBottom: '48px',
          }}
        >
          26 · Diciembre · 2026
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '56px' }}
        >
          <CountBox value={days}    label="Días"    />
          <CountBox value={hours}   label="Horas"   />
          <CountBox value={minutes} label="Minutos" />
          <CountBox value={seconds} label="Segundos"/>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}
        >
          <a href="#rsvp" className="btn-primary">
            <Heart size={16} />
            Confirmar Asistencia
          </a>
          <a href="#ceremonia" className="btn-outline" style={{ borderColor: 'rgba(201,169,110,0.6)', color: 'rgba(201,169,110,0.9)' }}>
            Ver Detalles
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)',
            color: 'rgba(255,255,255,0.55)',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          "Dos almas, un corazón y una promesa para toda la vida."
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={28} color="rgba(201,169,110,0.7)" />
      </motion.div>
    </section>
  );
}

// ============================================================
// INTRO
// ============================================================
function Intro() {
  const { ref, inView } = useInView();
  return (
    <section
      ref={ref}
      style={{ background: 'var(--ivory)', textAlign: 'center', padding: '100px 24px' }}
      className="pattern-bg"
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={stagger}
        style={{ maxWidth: '750px', margin: '0 auto' }}
      >
        <motion.div variants={fadeUp} className="gold-divider" style={{ marginBottom: '40px' }}>
          <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.8rem', color: 'var(--gold)', whiteSpace: 'nowrap' }}>
            Con amor compartimos
          </span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
            fontWeight: 300,
            lineHeight: 1.7,
            color: 'var(--cream-dark)',
            fontStyle: 'italic',
          }}
        >
          Con la bendición de Dios y el amor de nuestras familias, queremos compartir con ustedes el día más importante de nuestras vidas.
        </motion.p>

        <motion.div variants={fadeUp} style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
          <Star size={14} fill="var(--gold)" color="var(--gold)" />
          <Star size={18} fill="var(--gold)" color="var(--gold)" />
          <Star size={14} fill="var(--gold)" color="var(--gold)" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================================
// OUR STORY
// ============================================================
function OurStory() {
  const { ref, inView } = useInView(0.1);
  const items: TimelineItem[] = [
    {
      year: '2019',
      title: 'Cómo nos conocimos',
      desc: 'Una tarde de casualidades se convirtió en el inicio de la historia más bonita de nuestras vidas. Nuestras miradas se cruzaron y algo especial comenzó a florecer.',
      img: IMAGES.storyMet,
      icon: '👀',
    },
    {
      year: '2021',
      title: 'Nuestro primer viaje',
      desc: 'Juntos descubrimos nuevos horizontes, paisajes hermosos y la certeza de que el mundo es más bello cuando lo recorremos de la mano.',
      img: IMAGES.storyTravel,
      icon: '✈️',
    },
    {
      year: '2024',
      title: 'La propuesta de matrimonio',
      desc: 'Bajo un cielo lleno de estrellas, con rosas y velas, llegó el momento más emotivo de nuestra historia. Con un "sí" que lo cambió todo.',
      img: IMAGES.storyProposal,
      icon: '💍',
    },
    {
      year: '2026',
      title: 'El gran día',
      desc: 'El 26 de diciembre de 2026 sellaremos nuestra promesa ante Dios y nuestras familias. ¡Te invitamos a ser parte de este momento único!',
      img: IMAGES.weddingDay,
      icon: '💒',
    },
  ];

  return (
    <section id="historia" ref={ref} style={{ background: 'var(--beige)', padding: '100px 24px' }}>
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={stagger}
        style={{ maxWidth: '1100px', margin: '0 auto' }}
      >
        {/* Header */}
        <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p className="section-subtitle" style={{ marginBottom: '12px' }}>Nuestra Historia</p>
          <h2 className="section-title">El camino hacia el sí</h2>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', margin: '20px auto 0' }} />
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Center line (desktop) */}
          <div
            className="hidden md:block"
            style={{
              position: 'absolute', left: '50%', transform: 'translateX(-50%)',
              width: '1px', top: 0, bottom: 0,
              background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
            }}
          />

          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              style={{
                display: 'flex',
                flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
                alignItems: 'center',
                gap: '48px',
                marginBottom: '80px',
                position: 'relative',
              }}
              className="flex-col md:flex"
            >
              {/* Text */}
              <div style={{ flex: 1, textAlign: i % 2 === 0 ? 'right' : 'left' }} className="text-center md:text-inherit">
                <span style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: '1.5rem',
                  color: 'var(--gold)',
                  display: 'block',
                  marginBottom: '4px',
                }}>
                  {item.year}
                </span>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.8rem',
                  fontWeight: 500,
                  color: 'var(--cream-dark)',
                  marginBottom: '12px',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '0.9rem',
                  lineHeight: 1.8,
                  color: 'rgba(44,36,21,0.7)',
                }}>
                  {item.desc}
                </p>
              </div>

              {/* Center dot */}
              <div
                className="hidden md:flex"
                style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  background: 'var(--ivory)',
                  border: '3px solid var(--gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', flexShrink: 0, zIndex: 1,
                  boxShadow: '0 0 0 6px rgba(201,169,110,0.15)',
                }}
              >
                {item.icon}
              </div>

              {/* Image */}
              <div style={{ flex: 1 }} className="w-full md:flex-1">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 60px rgba(44,36,21,0.2)',
                    aspectRatio: '4/3',
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================================
// LOCATION CARDS
// ============================================================
function LocationCard({
  icon, title, subtitle, address, time, timeEnd, mapUrl, embedUrl,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  address: string;
  time: string;
  timeEnd?: string;
  mapUrl: string;
  embedUrl: string;
}) {
  const { ref, inView } = useInView();
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      style={{
        background: 'white',
        borderRadius: '28px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(44,36,21,0.1)',
        border: '1px solid rgba(201,169,110,0.2)',
      }}
      className="card-hover"
    >
      {/* Map embed */}
      <div style={{ height: '250px', overflow: 'hidden' }}>
        <iframe
          src={embedUrl}
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      </div>

      {/* Info */}
      <div style={{ padding: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', flexShrink: 0,
          }}>
            {icon}
          </div>
          <div>
            <p style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '1.3rem', color: 'var(--gold)',
            }}>{subtitle}</p>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.6rem', fontWeight: 500,
              color: 'var(--cream-dark)',
            }}>{title}</h3>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <MapPin size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.85rem', color: 'rgba(44,36,21,0.7)', lineHeight: 1.6 }}>
              {address}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Clock size={16} color="var(--gold)" />
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.85rem', color: 'rgba(44,36,21,0.7)' }}>
              {time}{timeEnd ? ` — ${timeEnd}` : ''}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calendar size={16} color="var(--gold)" />
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.85rem', color: 'rgba(44,36,21,0.7)' }}>
              26 de Diciembre, 2026
            </p>
          </div>
        </div>

        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', display: 'flex' }}>
          <MapPin size={16} />
          Ver Ubicación
          <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
}

function Locations() {
  const { ref, inView } = useInView();
  return (
    <section id="ceremonia" ref={ref} style={{ background: 'var(--ivory)', padding: '100px 24px' }} className="pattern-bg">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '70px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>
            El Gran Día
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Donde nos encontraremos</motion.h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          <LocationCard
            icon={<Church size={24} />}
            title="Parroquia Santa Lucía"
            subtitle="Misa de Matrimonio"
            address={"Calle 72B #25-06\nBarrio Ulpiano Lloreda\nCali, Valle del Cauca — Colombia"}
            time="7:00 PM"
            mapUrl="https://www.google.com/maps/search/Parroquia+Santa+Lucia+Cali+Valle+del+Cauca"
            embedUrl="https://www.openstreetmap.org/export/embed.html?bbox=-76.5541%2C3.3937%2C-76.5241%2C3.4237&layer=mapnik&marker=3.4087%2C-76.5391"
          />
          <LocationCard
            icon={<Star size={24} />}
            title="Celebración"
            subtitle="Recepción"
            address={"Calle 62 #12-69\nCali, Valle del Cauca — Colombia"}
            time="8:30 PM"
            timeEnd="1:00 AM"
            mapUrl="https://www.google.com/maps/search/Calle+62+12-69+Cali+Colombia"
            embedUrl="https://www.openstreetmap.org/export/embed.html?bbox=-76.5401%2C3.4120%2C-76.5101%2C3.4420&layer=mapnik&marker=3.4270%2C-76.5251"
          />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// GALLERY
// ============================================================
function Gallery() {
  const { ref, inView } = useInView(0.1);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const images = [
    { src: IMAGES.hero,          alt: 'Jhon y Jeidy — Retrato' },
    { src: IMAGES.storyMet,     alt: 'Cómo nos conocimos' },
    { src: IMAGES.storyTravel,  alt: 'Nuestro primer viaje' },
    { src: IMAGES.storyProposal, alt: 'La propuesta' },
    { src: IMAGES.gallery1,     alt: 'Sesión de fotos' },
    { src: IMAGES.gallery2,     alt: 'Momentos juntos' },
  ];

  return (
    <section id="galeria" ref={ref} style={{ background: 'var(--beige)', padding: '100px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>Recuerdos</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Nuestra Galería</motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          className="gallery-grid"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              onClick={() => setLightbox(i)}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                aspectRatio: i === 0 ? '3/4' : '4/3',
                boxShadow: '0 10px 30px rgba(44,36,21,0.15)',
                gridRow: i === 0 ? 'span 2' : 'span 1',
                position: 'relative',
              }}
            >
              <img
                src={img.src} alt={img.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(44,36,21,0.5) 0%, transparent 60%)',
                display: 'flex', alignItems: 'flex-end', padding: '20px',
                opacity: 0, transition: 'opacity 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
              >
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.8rem', color: 'white', letterSpacing: '0.1em' }}>
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute', top: '24px', right: '24px',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '48px', height: '48px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'white', zIndex: 10,
              }}
            >
              <X size={24} />
            </button>
            <button
              onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
              style={{
                position: 'absolute', left: '24px', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '56px', height: '56px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'white',
              }}
            >
              <ChevronLeft size={28} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: '16px' }}
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
              style={{
                position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '56px', height: '56px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'white',
              }}
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ============================================================
// SCHEDULE
// ============================================================
function Schedule() {
  const { ref, inView } = useInView(0.1);
  const items: ScheduleItem[] = [
<<<<<<< HEAD
    { time: '19:00 Hor', title: 'Ceremonia Religiosa',   icon: <Church size={20} /> },
=======
    { time: '7:00 PM', title: 'Ceremonia Religiosa',   icon: <Church size={20} /> },
>>>>>>> f0e037aab7f5a5be10cea432a0959e4a7c791920
    { time: '8:30 PM', title: 'Recepción de Invitados', icon: <Users size={20} /> },
    { time: '9:00 PM', title: 'Cena',                   icon: '🍽️' },
    { time: '10:00 PM', title: 'Brindis',               icon: '🥂' },
    { time: '10:30 PM', title: 'Primer Baile',           icon: '💃' },
    { time: '11:00 PM', title: 'Celebración y Fiesta',  icon: '🎉' },
  ];

  return (
    <section ref={ref} style={{ background: 'var(--ivory)', padding: '100px 24px' }} className="pattern-bg">
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>El Programa</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Programa del Evento</motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ position: 'relative' }}
        >
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: '80px', top: 0, bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
          }} />

          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                marginBottom: '36px',
                position: 'relative',
              }}
            >
              {/* Time */}
              <div style={{
                width: '80px', textAlign: 'right', flexShrink: 0,
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.1em',
                color: 'var(--gold-dark)',
              }}>
                {item.time}
              </div>

              {/* Dot */}
              <div style={{
                width: '14px', height: '14px', borderRadius: '50%',
                background: 'var(--gold)',
                flexShrink: 0,
                boxShadow: '0 0 0 4px rgba(201,169,110,0.2)',
                position: 'relative', zIndex: 1,
              }} />

              {/* Card */}
              <motion.div
                whileHover={{ x: 6 }}
                style={{
                  flex: 1,
                  background: 'white',
                  borderRadius: '16px',
                  padding: '16px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  boxShadow: '0 4px 20px rgba(44,36,21,0.07)',
                  border: '1px solid rgba(201,169,110,0.15)',
                }}
              >
                <span style={{ fontSize: typeof item.icon === 'string' ? '1.4rem' : undefined, color: 'var(--gold)' }}>
                  {item.icon}
                </span>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  fontWeight: 500,
                  color: 'var(--cream-dark)',
                }}>
                  {item.title}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// RSVP
// ============================================================
function RSVP() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    attending: 'yes', guests: '0',
    dietary: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
  };

  const fields = [
    { key: 'name',   label: 'Nombre completo',      type: 'text',  placeholder: 'Tu nombre y apellido' },
    { key: 'email',  label: 'Correo electrónico',   type: 'email', placeholder: 'tu@correo.com' },
    { key: 'phone',  label: 'Teléfono',              type: 'tel',   placeholder: '+57 300 000 0000' },
  ];

  return (
    <section id="rsvp" ref={ref} style={{ background: 'var(--beige)', padding: '100px 24px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>Confirmación</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">¿Podrás acompañarnos?</motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '0.9rem', color: 'rgba(44,36,21,0.65)',
              marginTop: '16px', lineHeight: 1.7,
            }}
          >
            Por favor confirma tu asistencia antes del <strong>10 de diciembre de 2026</strong>.
          </motion.p>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: 'white',
                borderRadius: '28px',
                padding: '60px 40px',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(44,36,21,0.1)',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                style={{ fontSize: '4rem', marginBottom: '24px' }}
              >
                ❤️
              </motion.div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2rem', fontWeight: 500,
                color: 'var(--cream-dark)', marginBottom: '16px',
              }}>
                ¡Gracias, {form.name.split(' ')[0]}!
              </h3>
              <p style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '1rem', color: 'rgba(44,36,21,0.65)',
                lineHeight: 1.7,
              }}>
                Gracias por acompañarnos en este momento tan especial. <br />
                ¡Nos vemos el 26 de diciembre!
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={stagger}
              onSubmit={handleSubmit}
              style={{
                background: 'white',
                borderRadius: '28px',
                padding: '48px',
                boxShadow: '0 20px 60px rgba(44,36,21,0.1)',
              }}
            >
              <div style={{ display: 'grid', gap: '20px' }}>
                {fields.map(f => (
                  <motion.div key={f.key} variants={fadeUp}>
                    <label style={{
                      display: 'block',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.75rem', fontWeight: 600,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: 'var(--gold-dark)', marginBottom: '8px',
                    }}>
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      className="form-input"
                      required
                    />
                  </motion.div>
                ))}

                <motion.div variants={fadeUp}>
                  <label style={{
                    display: 'block', fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--gold-dark)', marginBottom: '8px',
                  }}>
                    ¿Asistiré?
                  </label>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {['yes', 'no'].map(val => (
                      <label
                        key={val}
                        style={{
                          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          gap: '8px', padding: '12px', borderRadius: '12px', cursor: 'pointer',
                          border: `2px solid ${form.attending === val ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}`,
                          background: form.attending === val ? 'rgba(201,169,110,0.1)' : 'transparent',
                          transition: 'all 0.3s ease',
                          fontFamily: "'Montserrat', sans-serif", fontSize: '0.85rem',
                          color: form.attending === val ? 'var(--gold-dark)' : 'rgba(44,36,21,0.5)',
                          fontWeight: 600,
                        }}
                      >
                        <input
                          type="radio" name="attending" value={val}
                          checked={form.attending === val}
                          onChange={e => setForm({ ...form, attending: e.target.value })}
                          style={{ display: 'none' }}
                        />
                        {val === 'yes' ? '✓ Asistiré' : '✗ No podré'}
                      </label>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label style={{
                    display: 'block', fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--gold-dark)', marginBottom: '8px',
                  }}>
                    Número de acompañantes
                  </label>
                  <select
                    value={form.guests}
                    onChange={e => setForm({ ...form, guests: e.target.value })}
                    className="form-input"
                  >
                    {['0', '1', '2', '3', '4', '5+'].map(n => (
                      <option key={n} value={n}>{n === '0' ? 'Solo yo' : `${n} acompañante${n !== '1' ? 's' : ''}`}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label style={{
                    display: 'block', fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--gold-dark)', marginBottom: '8px',
                  }}>
                    Restricciones alimentarias (opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Vegetariano, alérgico a mariscos..."
                    value={form.dietary}
                    onChange={e => setForm({ ...form, dietary: e.target.value })}
                    className="form-input"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label style={{
                    display: 'block', fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--gold-dark)', marginBottom: '8px',
                  }}>
                    Mensaje para los novios (opcional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Escribe tus mejores deseos..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="form-input"
                    style={{ resize: 'vertical' }}
                  />
                </motion.div>

                <motion.button
                  variants={fadeUp}
                  type="submit"
                  className="btn-primary"
                  disabled={status === 'loading'}
                  style={{ width: '100%', fontSize: '0.9rem', padding: '16px' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'loading' ? (
                    <span>Enviando...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      Confirmar Asistencia
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ============================================================
// GIFT REGISTRY
// ============================================================
function GiftRegistry() {
  const { ref, inView } = useInView();
  const cards = [
    {
      icon: <Building2 size={28} />,
      title: 'Transferencia Bancaria',
      desc: 'Bancolombia',
      detail: 'Cuenta Ahorros: 123-456789-00\nCédula: 1.234.567.890\nJhon Apellido',
      color: '#5C7A6A',
    },
    {
      icon: <Smartphone size={28} />,
      title: 'Nequi',
      desc: 'Envía tu regalo fácilmente',
      detail: '+57 300 000 0000',
      qr: true,
      qrLabel: 'QR Nequi',
      color: '#6B4CA8',
    },
    {
      icon: <Smartphone size={28} />,
      title: 'Daviplata',
      desc: 'Pago rápido y seguro',
      detail: '+57 300 000 0001',
      qr: true,
      qrLabel: 'QR Daviplata',
      color: '#E03B24',
    },
    {
      icon: <Gift size={28} />,
      title: 'Lista de Regalos',
      desc: 'Artículos para nuestro hogar',
      detail: 'Exito.com — Código: JHJD2026',
      color: '#C9A96E',
    },
  ];

  return (
    <section ref={ref} style={{ background: 'var(--ivory)', padding: '100px 24px' }} className="pattern-bg">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>Con cariño</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Mesa de Regalos</motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "'Montserrat', sans-serif", fontSize: '0.9rem',
              color: 'rgba(44,36,21,0.6)', marginTop: '16px', lineHeight: 1.7,
              maxWidth: '500px', margin: '16px auto 0',
            }}
          >
            Tu presencia es nuestro mejor regalo. Si deseas obsequiarnos algo, aquí encontrarás algunas opciones.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              style={{
                background: 'white',
                borderRadius: '24px',
                padding: '32px 24px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(44,36,21,0.08)',
                border: '1px solid rgba(201,169,110,0.15)',
                cursor: 'default',
              }}
            >
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                background: card.color, color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', opacity: 0.9,
              }}>
                {card.icon}
              </div>

              {card.qr && (
                <div style={{
                  width: '100px', height: '100px', margin: '0 auto 16px',
                  background: `repeating-conic-gradient(#000 0% 25%, #fff 0% 50%) 0 0 / 8px 8px`,
                  borderRadius: '8px',
                  opacity: 0.8,
                }} />
              )}

              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.4rem', fontWeight: 500,
                color: 'var(--cream-dark)', marginBottom: '8px',
              }}>
                {card.title}
              </h3>
              <p style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                color: card.color, fontWeight: 600, marginBottom: '12px',
              }}>
                {card.desc}
              </p>
              <p style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '0.85rem', color: 'rgba(44,36,21,0.6)',
                lineHeight: 1.6, whiteSpace: 'pre-line',
              }}>
                {card.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// MESSAGE BOOK
// ============================================================
function MessageBook() {
  const { ref, inView } = useInView();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', name: 'María García', text: '¡Felicitaciones a esta hermosa pareja! Que Dios los llene de bendiciones en este nuevo camino juntos. ❤️', date: '2026-11-28' },
    { id: '2', name: 'Carlos Rodríguez', text: 'Jhon y Jeidy, son la prueba de que el amor verdadero existe. ¡Muchos años de felicidad juntos!', date: '2026-11-27' },
    { id: '3', name: 'Ana Martínez', text: '¡Qué alegría tan grande! Los veo muy enamorados. ¡Que sea una boda inolvidable!', date: '2026-11-26' },
  ]);
  const [form, setForm] = useState({ name: '', text: '' });
  const [sending, setSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setMessages(prev => [{
      id: Date.now().toString(),
      name: form.name,
      text: form.text,
      date: new Date().toISOString().split('T')[0],
    }, ...prev]);
    setForm({ name: '', text: '' });
    setSending(false);
  };

  return (
    <section ref={ref} style={{ background: 'var(--beige)', padding: '100px 24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <motion.p variants={fadeUp} className="section-subtitle" style={{ marginBottom: '12px' }}>Para los novios</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Libro de Mensajes</motion.h2>
        </motion.div>

        {/* Write form */}
        <motion.form
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          onSubmit={handleSend}
          style={{
            background: 'white',
            borderRadius: '24px',
            padding: '36px',
            marginBottom: '40px',
            boxShadow: '0 10px 30px rgba(44,36,21,0.08)',
          }}
        >
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <MessageSquare size={20} color="var(--gold)" />
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.4rem', fontWeight: 500,
              color: 'var(--cream-dark)',
            }}>
              Deja tu mensaje
            </span>
          </motion.div>

          <div style={{ display: 'grid', gap: '16px' }}>
            <motion.input
              variants={fadeUp}
              type="text"
              placeholder="Tu nombre"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="form-input"
              required
            />
            <motion.textarea
              variants={fadeUp}
              rows={3}
              placeholder="Escribe tus mejores deseos para Jhon y Jeidy..."
              value={form.text}
              onChange={e => setForm({ ...form, text: e.target.value })}
              className="form-input"
              style={{ resize: 'vertical' }}
              required
            />
            <motion.button
              variants={fadeUp}
              type="submit"
              className="btn-primary"
              disabled={sending}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {sending ? 'Enviando...' : (<><Send size={16} /> Enviar Mensaje</>)}
            </motion.button>
          </div>
        </motion.form>

        {/* Messages list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px 28px',
                  boxShadow: '0 4px 20px rgba(44,36,21,0.07)',
                  border: '1px solid rgba(201,169,110,0.1)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.9rem', fontWeight: 700,
                    }}>
                      {msg.name[0].toUpperCase()}
                    </div>
                    <span style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.9rem', fontWeight: 600,
                      color: 'var(--cream-dark)',
                    }}>
                      {msg.name}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem', color: 'rgba(44,36,21,0.4)',
                  }}>
                    {new Date(msg.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.1rem', fontStyle: 'italic',
                  color: 'rgba(44,36,21,0.75)', lineHeight: 1.7,
                }}>
                  "{msg.text}"
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MUSIC PLAYER
// ============================================================
function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }, [playing]);

  return (
    <>
      <audio ref={audioRef} loop>
        {/* Free romantic piano music (public domain) */}
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" type="audio/mpeg" />
      </audio>

      <div className="music-player">
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              style={{
                background: 'rgba(44,36,21,0.9)',
                backdropFilter: 'blur(20px)',
                borderRadius: '16px',
                padding: '16px 20px',
                display: 'flex', alignItems: 'center', gap: '12px',
                border: '1px solid rgba(201,169,110,0.3)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', color: 'white' }}>
                  Música Romántica
                </span>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.7rem', color: 'var(--gold-light)', letterSpacing: '0.1em' }}>
                  Instrumental para nuestra boda
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => { toggle(); setExpanded(true); }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: playing
              ? 'linear-gradient(135deg, var(--gold-dark), var(--gold))'
              : 'rgba(44,36,21,0.85)',
            border: '2px solid rgba(201,169,110,0.5)',
            backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'white',
            boxShadow: playing ? '0 0 20px rgba(201,169,110,0.5)' : 'none',
            transition: 'all 0.3s ease',
          }}
          aria-label={playing ? 'Silenciar música' : 'Activar música'}
        >
          {playing ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </motion.button>
      </div>
    </>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1A110A, #2C2415)',
      padding: '80px 24px 48px',
      textAlign: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
          color: 'var(--gold-light)',
          marginBottom: '24px',
        }}>
          Jhon &amp; Jeidy
        </p>

        <div style={{ width: '60px', height: '1px', background: 'rgba(201,169,110,0.4)', margin: '0 auto 32px' }} />

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
          fontStyle: 'italic',
          color: 'rgba(255,255,255,0.65)',
          lineHeight: 1.8,
          maxWidth: '600px',
          margin: '0 auto 40px',
        }}>
          "Gracias por ser parte de nuestra historia de amor. Esperamos compartir este día inolvidable junto a ustedes."
        </p>

        <motion.a
          href="#hero"
          whileHover={{ scale: 1.05 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <Heart size={18} fill="var(--gold)" color="var(--gold)" />
          <span style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.8rem', fontWeight: 600,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(201,169,110,0.7)',
          }}>
            Con todo nuestro amor
          </span>
          <Heart size={18} fill="var(--gold)" color="var(--gold)" />
        </motion.a>

        <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
          <p style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)',
          }}>
<<<<<<< HEAD
            Ing.Jhon Arias
=======
            26 · XII · MMXXVI — Cali, Colombia
>>>>>>> f0e037aab7f5a5be10cea432a0959e4a7c791920
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function WeddingPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <OurStory />
        <Locations />
        <Gallery />
        <Schedule />
        <RSVP />
        <GiftRegistry />
        <MessageBook />
        <Footer />
      </main>
      <MusicPlayer />
    </>
  );
}
