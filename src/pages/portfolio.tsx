import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Menu, X } from 'lucide-react';
import { contentByLang, type Language } from '@/data/content';
import { ProductMap } from '@/components/product-map';

const BASE = import.meta.env.BASE_URL;
const EMAIL = 'lucasmafilzodacosta@gmail.com';

const EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
const VIEWPORT = { once: false, amount: 0.18 } as const;

function formatBrazilTime(date: Date): string {
  const hhmm = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return `${hhmm} GMT-3`;
}

function useBrazilClock(): string {
  const [time, setTime] = useState(() => formatBrazilTime(new Date()));

  useEffect(() => {
    const tick = () => setTime(formatBrazilTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function LanguageSwitch({
  lang,
  setLang,
  label,
}: {
  lang: Language;
  setLang: (l: Language) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-stretch border overflow-hidden flex-none"
      style={{
        borderRadius: 5,
        borderColor: 'var(--border-subtle)',
        background: 'rgba(16, 21, 34, 0.72)',
      }}
    >
      {(['en', 'pt'] as const).map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            data-testid={`button-lang-${code}`}
            className="font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer transition-colors"
            style={{
              minWidth: 38,
              minHeight: 34,
              padding: '6px 10px',
              border: 'none',
              background: isActive ? 'var(--brand)' : 'transparent',
              color: isActive ? 'var(--on-brand)' : 'var(--text-secondary)',
            }}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

function AmbientBackground() {
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
        document.documentElement.style.setProperty('--my', `${e.clientY}px`);
        raf = 0;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-spotlight" />
      <div className="bg-grain" />
    </div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: 'linear-gradient(90deg, var(--brand-strong), var(--brand), var(--brand-text))',
      }}
      className="fixed top-0 left-0 right-0 h-[2px] z-40 pointer-events-none"
    />
  );
}

function Header({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const btn = useRef<HTMLButtonElement>(null);
  const timeStr = useBrazilClock();
  const t = contentByLang[lang].ui.nav;

  const navItems = [
    { href: '#projetos', label: t.projects, id: 'projetos' },
    { href: '#sobre', label: t.about, id: 'sobre' },
    { href: '#trajetoria', label: t.timeline, id: 'trajetoria' },
    { href: '#contato', label: t.contact, id: 'contato' },
  ];

  useEffect(() => {
    const ids = ['inicio', 'projetos', 'competencias', 'sobre', 'trajetoria', 'contato'];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-20 border-b"
      style={{
        background: 'rgba(8, 11, 18, 0.78)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      <div className="wrap flex items-center justify-between gap-4 lg:gap-6" style={{ height: 'var(--header-h)' }}>
        <a
          href="#inicio"
          className="no-underline flex items-center gap-2.5 flex-none"
          style={{ color: 'var(--text-primary)', fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}
          data-testid="link-home"
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full pulse-dot"
            style={{ background: 'var(--brand)' }}
          />
          Lucas Mafilzo
        </a>

        <nav aria-label={t.ariaMain} className="hidden md:flex items-center gap-6 lg:gap-7">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={n.href}
              className="navlink"
              aria-current={active === n.id ? 'true' : undefined}
              data-testid={`link-nav-${n.id}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3.5 flex-none">
          <div className="text-right leading-tight" data-testid="topbar-clock">
            <p
              className="hidden lg:block m-0 text-[13px] font-semibold"
              style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
            >
              {t.location}
            </p>
            <p
              className="m-0 lg:mt-0.5 font-mono text-xs tabular-nums"
              style={{ color: 'var(--text-muted)', letterSpacing: '0.03em' }}
            >
              {timeStr}
            </p>
          </div>
          <LanguageSwitch lang={lang} setLang={setLang} label={t.languageLabel} />
        </div>

        <div className="flex md:hidden items-center gap-2.5">
          <LanguageSwitch lang={lang} setLang={setLang} label={t.languageLabel} />
          <button
            ref={btn}
            type="button"
            className="btn btn-secondary"
            style={{ minHeight: 38, minWidth: 38, padding: '8px 12px', fontSize: '0.875rem' }}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
            data-testid="button-menu"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span>{t.menu}</span>
          </button>
        </div>
      </div>

      <div id="menu-mobile" hidden={!open} className="md:hidden border-t" style={{ background: 'var(--canvas)' }}>
        <div className="wrap py-3 border-b flex items-center justify-between gap-4">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t.location}
          </span>
          <span
            className="font-mono text-xs tabular-nums"
            style={{ color: 'var(--text-muted)' }}
            data-testid="mobile-clock"
          >
            {timeStr}
          </span>
        </div>
        <nav aria-label={t.ariaMobile} className="wrap flex flex-col py-3">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={n.href}
              onClick={() => setOpen(false)}
              className="navlink border-b last:border-b-0"
              style={{ padding: '14px 0', fontSize: '1.125rem' }}
              data-testid={`link-mobile-${n.id}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero({ lang }: { lang: Language }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const t = contentByLang[lang].ui.hero;

  return (
    <section ref={heroRef} id="inicio" className="relative overflow-hidden z-[1]" aria-labelledby="hero-title">
      <div
        className="wrap grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center py-12 lg:py-20"
        style={{ minHeight: 'min(760px, calc(100svh - var(--header-h)))' }}
      >
        <div className="md:col-span-6 lg:col-span-7 relative z-[2] min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, ease: EASE }}
            className="t-label"
            style={{ color: 'var(--brand-text)' }}
          >
            {t.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="t-hero mt-6 lg:mr-[-8rem]"
          >
            {t.greeting} <span style={{ color: 'var(--brand)' }}>Lucas Mafilzo.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#projetos" className="btn btn-primary" data-testid="link-ver-projetos">
              {t.ctaProjects} <ArrowRight aria-hidden />
            </a>
            <a href="#contato" className="btn btn-secondary" data-testid="link-conversar">
              {t.ctaContact}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="mt-14 hidden lg:flex gap-10 t-label"
          >
            <div>
              <dt>{t.baseLabel}</dt>
              <dd className="m-0 mt-1" style={{ color: 'var(--text-secondary)' }}>
                {t.baseValue}
              </dd>
            </div>
            <div>
              <dt>{t.focusLabel}</dt>
              <dd className="m-0 mt-1" style={{ color: 'var(--text-secondary)' }}>
                {t.focusValue}
              </dd>
            </div>
          </motion.dl>
        </div>

        <div
          className="md:col-span-6 lg:col-span-5 relative flex justify-center md:justify-end self-end"
          aria-hidden="true"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            style={{ scale: haloScale }}
            className="halo absolute inset-x-[-10%] top-[0%] bottom-[10%] z-[1]"
          />
          <motion.img
            src={`${BASE}assets/lucas-mafilzo-portrait-cutout.png`}
            alt=""
            width={768}
            height={1024}
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="portrait-img relative z-[1] w-auto object-contain max-h-[360px] md:max-h-[560px] lg:max-h-[640px]"
          />
        </div>
      </div>
    </section>
  );
}

function Capabilities({ lang, onSelect }: { lang: Language; onSelect: (id: string) => void }) {
  const { capabilities, ui } = contentByLang[lang];
  const t = ui.capabilities;

  return (
    <section
      id="competencias"
      className="section border-y"
      style={{ background: 'rgba(16, 21, 34, 0.72)', backdropFilter: 'blur(10px)' }}
      aria-labelledby="comp-title"
    >
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="t-label m-0">{t.eyebrow}</p>
          <h2 id="comp-title" className="t-section mt-4">
            {t.title}
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.project}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
              className="border-t pt-6 flex flex-col group"
            >
              <span className="font-mono text-sm" style={{ color: 'var(--brand-text)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="t-card mt-3 transition-colors group-hover:text-white">{c.title}</h3>
              <p className="t-small mt-4">{c.practice}</p>
              <p className="t-label mt-5 normal-case" style={{ letterSpacing: '0.02em' }}>
                {c.tech}
              </p>
              <a
                href={`#${c.project}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(c.project);
                }}
                className="btn btn-text mt-auto self-start pt-4"
                data-testid={`link-evidence-${c.project}`}
              >
                {c.link} <ArrowRight aria-hidden />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ lang }: { lang: Language }) {
  const t = contentByLang[lang].ui.about;

  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.52, ease: EASE }}
        >
          <p className="t-label m-0">{t.eyebrow}</p>
          <h2 id="sobre-title" className="t-section mt-4">
            {t.title}
          </h2>
          <p className="t-body mt-8">{t.p1}</p>
          <p className="t-body mt-5">{t.p2}</p>
        </motion.div>

        <motion.aside
          className="lg:col-span-5 lg:mt-20 p-8 border glass-surface card-interactive"
          style={{ borderRadius: 12 }}
          aria-labelledby="nota-title"
          initial={{ opacity: 0, x: 24, y: 16 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        >
          <p className="t-label m-0" style={{ color: 'var(--brand-text)' }}>
            {t.asideEyebrow}
          </p>
          <h3 id="nota-title" className="t-card mt-3">
            {t.asideTitle}
          </h3>
          <p className="t-small mt-4" style={{ fontSize: '1rem', lineHeight: 1.65 }}>
            {t.asideBody}
          </p>
        </motion.aside>
      </div>
    </section>
  );
}

function Entry({
  period,
  role,
  org,
  bullets,
  index,
  opensNewTab,
}: {
  period: string;
  role: string;
  org: string;
  bullets?: string[];
  index: number;
  opensNewTab: string;
}) {
  const orgIcon = org.startsWith('Ploomes')
    ? `${BASE}assets/ploomes-icon.svg`
    : org.startsWith('Tergo')
      ? `${BASE}assets/tergo-icon.png`
      : null;

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.48, delay: Math.min(index * 0.07, 0.24), ease: EASE }}
      className="border-b grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 py-8"
    >
      <p className="lg:col-span-3 font-mono text-sm m-0 pt-1 flex items-start gap-2.5" style={{ color: 'var(--text-muted)' }}>
        <span
          aria-hidden="true"
          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none"
          style={{ background: 'var(--brand)' }}
        />
        {period}
      </p>
      <div className="lg:col-span-9 min-w-0">
        <h3 className="t-card">{role}</h3>
        <p className="m-0 mt-1.5 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
          {orgIcon && (
            <img
              src={orgIcon}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="w-4 h-4 object-contain rounded-[3px] flex-none"
            />
          )}
          <span>{org}</span>
        </p>
        {bullets && (
          <ul className="mt-4 grid gap-2 p-0 m-0 list-none">
            {bullets.map((b) => (
              <li key={b} className="t-body flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.7em] w-2 h-px flex-none"
                  style={{ background: 'var(--brand)' }}
                />
                <span>
                  {b.includes('Credilink') ? (
                    <>
                      {b.split('Credilink')[0]}
                      <a
                        href="https://www.credilink.com.br/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4"
                        style={{ color: 'var(--brand-text)' }}
                      >
                        Credilink
                        <span className="sr-only">{opensNewTab}</span>
                      </a>
                      {b.split('Credilink')[1]}
                    </>
                  ) : (
                    b
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  );
}

function Timeline({ lang }: { lang: Language }) {
  const { experience, education, ui } = contentByLang[lang];
  const t = ui.timeline;

  return (
    <section id="trajetoria" className="section" aria-labelledby="traj-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <motion.div
          className="border-t pt-16 lg:pt-24"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="t-label m-0">{t.eyebrow}</p>
          <h2 id="traj-title" className="t-section mt-4">
            {t.title}
          </h2>
        </motion.div>

        <ol className="mt-10 border-t list-none p-0 m-0">
          {experience.map((e, i) => (
            <Entry key={`${lang}-${i}`} {...e} index={i} opensNewTab={t.opensNewTab} />
          ))}
        </ol>

        <motion.h3
          className="t-label mt-16 mb-0"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {t.educationTitle}
        </motion.h3>
        <ol className="mt-4 border-t list-none p-0 m-0">
          {education.map((e, i) => (
            <Entry key={`${lang}-edu-${i}`} {...e} index={i} opensNewTab={t.opensNewTab} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Language }) {
  const [copied, setCopied] = useState(false);
  const t = contentByLang[lang].ui.contact;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="contato" className="section border-t" style={{ padding: '96px 0' }} aria-labelledby="contato-title">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.52, ease: EASE }}
        >
          <p className="t-label m-0">{t.eyebrow}</p>
          <h2
            id="contato-title"
            className="t-section mt-4"
            style={{ maxWidth: '18ch', fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}
          >
            {t.titlePrefix} <span style={{ color: 'var(--brand)' }}>{t.titleAccent}</span>
          </h2>
          <p className="t-lead mt-6">{t.lead}</p>
        </motion.div>

        <motion.div
          className="lg:col-span-5 lg:pt-12 flex flex-col gap-6"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.52, delay: 0.1, ease: EASE }}
        >
          <div>
            <p className="t-label m-0">{t.emailLabel}</p>
            <p
              className="m-0 mt-2 font-semibold text-lg"
              style={{ overflowWrap: 'anywhere' }}
              data-testid="text-email"
            >
              {EMAIL}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary" data-testid="link-email">
              <Mail aria-hidden /> {t.sendEmail}
            </a>
            <button
              type="button"
              onClick={copy}
              className="btn btn-secondary"
              data-testid="button-copy-email"
            >
              {copied ? <Check aria-hidden style={{ color: 'var(--success)' }} /> : <Copy aria-hidden />}
              {copied ? t.copiedEmail : t.copyEmail}
            </button>
          </div>
          <span role="status" className="sr-only">
            {copied ? t.copiedSr : ''}
          </span>
          <ul className="list-none p-0 m-0 border-t">
            {[
              ['LinkedIn', 'https://www.linkedin.com/in/lucas-mafilzo/', 'linkedin.com/in/lucas-mafilzo'],
              ['GitHub', 'https://github.com/ayato-tk', 'github.com/ayato-tk'],
            ].map(([n, u, s]) => (
              <li key={n} className="border-b">
                <a
                  href={u}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-4 no-underline group"
                  style={{ color: 'var(--text-primary)' }}
                  data-testid={`link-${n.toLowerCase()}`}
                >
                  <span className="font-semibold">{n}</span>
                  <span className="flex items-center gap-2 t-small min-w-0" style={{ overflowWrap: 'anywhere' }}>
                    {s}
                    <ArrowUpRight
                      aria-hidden
                      className="w-[18px] h-[18px] flex-none transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      style={{ color: 'var(--brand-text)' }}
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      <footer className="wrap mt-24 pt-8 border-t flex flex-col sm:flex-row justify-between gap-2 t-label">
        <span>Lucas Mafilzo · {new Date().getFullYear()}</span>
        <span>{t.footerLocation}</span>
      </footer>
    </section>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState<Language>('en');
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = contentByLang[lang].ui.pageTitle;
  }, [lang]);

  const selectProject = useCallback(
    (id: string) => {
      const list = contentByLang[lang].projects;
      const i = list.findIndex((p) => p.id === id);
      if (i >= 0) setSelected(i);
      const target = document.getElementById('projetos');
      target?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
      setTimeout(() => document.getElementById(`tab-${id}`)?.focus({ preventScroll: true }), 400);
    },
    [lang],
  );

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />
      <ScrollProgressBar />
      <a href="#conteudo-principal" className="skip" data-testid="link-skip">
        {contentByLang[lang].ui.skipToContent}
      </a>
      <Header lang={lang} setLang={setLang} />
      <main id="conteudo-principal" tabIndex={-1} className="outline-none relative z-[1]">
        <Hero lang={lang} />
        <ProductMap lang={lang} selected={selected} setSelected={setSelected} />
        <Capabilities lang={lang} onSelect={selectProject} />
        <About lang={lang} />
        <Timeline lang={lang} />
        <Contact lang={lang} />
      </main>
    </MotionConfig>
  );
}
