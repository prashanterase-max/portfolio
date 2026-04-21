import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Palette,
  Server,
  Sparkles,
  SunMedium,
  Twitter,
  X,
  ChevronUp,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Twitter', href: 'https://x.com', icon: Twitter },
  { label: 'Email', href: 'mailto:hello@example.com', icon: Mail },
];

const stats = [
  { value: 3, suffix: '+', label: 'Projects shipped' },
  { value: 3, suffix: 'rd', label: 'Year BCA student' },
  { value: 6, suffix: '+', label: 'Technologies mastered' },
  { value: 100, suffix: '%', label: 'Passion for building' },
];

const skills = [
  { name: 'React & Frontend Development', level: 88 },
  { name: 'Node.js & Express', level: 82 },
  { name: 'MongoDB & Databases', level: 80 },
  { name: 'UI / UX Design', level: 78 },
  { name: 'REST APIs & Integration', level: 84 },
  { name: 'Git & Version Control', level: 85 },
];

const techStack = ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JavaScript', 'Git', 'Vercel'];

const projects = [
  {
    title: 'Prachi Bus',
    category: 'Full-stack web app',
    description: 'Premium bus reservation platform with real-time seat booking, route search, and a clean travel-focused UI. Supports user auth, dynamic scheduling, and mobile-responsive design.',
    metrics: 'Live on Vercel',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://bus-reservation-6wmp-4myhep4zz-prashanterase-maxs-projects.vercel.app',
    githubUrl: 'https://github.com/prashanterase',
  },
  {
    title: 'MERN E-Commerce',
    category: 'Full-stack e-commerce',
    description: 'Feature-rich fashion e-commerce store with category browsing, WhatsApp integration, cart management, and a dark-themed UI. Built on the MERN stack with real-time product listings.',
    metrics: 'Live on Render',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: 'https://mern-ecommerce-f06o.onrender.com',
    githubUrl: 'https://github.com/prashanterase',
  },
  {
    title: 'CouchConnect',
    category: 'Travel & community platform',
    description: 'A travel community app to explore locals, find stays, and connect with the world. Features destination discovery, interactive map, Q&A, and traveler verification.',
    metrics: 'Live on Vercel',
    tech: ['React', 'Node.js', 'MongoDB', 'Maps API'],
    liveUrl: 'https://couchconnect-im93-i2kjc7f14-prashanterase-maxs-projects.vercel.app',
    githubUrl: 'https://github.com/prashanterase',
  },
];

const services = [
  {
    title: 'Full-Stack Web Apps',
    description: 'End-to-end MERN stack applications with clean architecture, user authentication, and responsive design built for real users.',
    icon: Code2,
  },
  {
    title: 'Frontend Development',
    description: 'Pixel-perfect, interactive UIs using React and Tailwind CSS with smooth animations and mobile-first layouts.',
    icon: Palette,
  },
  {
    title: 'Backend & REST APIs',
    description: 'Robust Node.js and Express APIs with MongoDB, secure auth flows, and clean data models ready for production.',
    icon: Server,
  },
];

const timeline = [
  {
    year: '2025',
    title: 'Freelance Developer',
    org: 'Self-employed',
    description: 'Building and deploying full-stack web applications for real-world use cases, including bus booking, e-commerce, and travel platforms.',
    icon: Briefcase,
  },
  {
    year: '2024',
    title: '3rd Year BCA Student',
    org: 'University',
    description: 'Pursuing Bachelor of Computer Applications, deepening knowledge in data structures, web technologies, and software engineering.',
    icon: GraduationCap,
  },
  {
    year: '2023',
    title: 'Started MERN Stack Journey',
    org: 'Self-learning',
    description: 'Dived deep into the MERN stack, building projects from scratch and deploying them live on Vercel and Render.',
    icon: Layers3,
  },
  {
    year: '2022',
    title: 'Began BCA',
    org: 'University',
    description: 'Started Bachelor of Computer Applications, learning programming fundamentals, C, Java, and web basics.',
    icon: Sparkles,
  },
];

const testimonials = [
  {
    quote: 'Prashant built our bus booking platform from scratch. The UI is clean, fast, and works perfectly on mobile. Really impressive for a student developer.',
    name: 'Rahul Sharma',
    role: 'Client, Prachi Bus',
  },
  {
    quote: 'The e-commerce site he built has everything we needed — product categories, cart, WhatsApp integration. Delivered on time and looks great.',
    name: 'Neha Patel',
    role: 'Client, MERN E-Commerce',
  },
  {
    quote: 'CouchConnect is a genuinely well-thought-out app. The map, Q&A, and traveler verification features show real product thinking beyond just coding.',
    name: 'Arjun Verma',
    role: 'Peer Developer',
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function Counter({ value, suffix, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const spring = useSpring(0, { duration: 2200, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (current) => {
      setDisplayValue(Math.round(current));
    });

    return unsubscribe;
  }, [spring]);

  return (
    <div ref={ref} className="glass-card rounded-3xl p-6 text-left shadow-depth">
      <motion.div className="text-4xl font-semibold tracking-tight text-white">
        {displayValue}
        <span>{suffix}</span>
      </motion.div>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  );
}

function MagneticButton({ children, className = '', ...props }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
}

function TiltCard({ children, className = '' }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 10);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-cyan-300">
        <span className="h-2 w-2 rounded-full bg-cyan-300" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.35]);
  const heroCardY = useTransform(scrollY, [0, 700], [0, -60]);

  const roles = useMemo(
    () => ['MERN Stack Developer', 'React Frontend Developer', 'BCA Student & Builder', 'Full-Stack Web Developer'],
    []
  );

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    let mounted = true;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = roles[wordIndex];
      const next = deleting ? word.slice(0, charIndex - 1) : word.slice(0, charIndex + 1);
      if (mounted) setTypedText(next);
      charIndex = deleting ? charIndex - 1 : charIndex + 1;

      if (!deleting && charIndex === word.length) {
        deleting = true;
        timer = window.setTimeout(tick, 1300);
        return;
      }

      if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roles.length;
      }

      timer = window.setTimeout(tick, deleting ? 50 : 90);
    };

    timer = window.setTimeout(tick, 600);
    return () => {
      mounted = false;
      window.clearTimeout(timer);
    };
  }, [roles]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 220);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-shell min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)] selection:bg-cyan-400/30 selection:text-white">
      <motion.div className="progress-bar" style={{ scaleX: progressScale }} />
      <div
        className="pointer-events-none fixed inset-0 z-10 hidden md:block"
        style={{
          background: `radial-gradient(220px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.14), transparent 65%)`,
        }}
      />

      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <div className="relative flex flex-col items-center gap-6">
              <motion.div
                className="h-24 w-24 rounded-[28px] border border-cyan-400/30 bg-white/5"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute inset-3 rounded-[22px] border border-white/10 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-violet-500/25 backdrop-blur-xl" />
              </motion.div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.5em] text-cyan-300">Loading portfolio</p>
                <motion.div className="mt-4 h-1 w-52 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-violet-500"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div className="gradient-blob left-[-10rem] top-[-8rem]" animate={{ x: [0, 80, -30, 0], y: [0, 60, -10, 0], rotate: [0, 80, 160, 240] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="gradient-blob gradient-blob--secondary right-[-12rem] top-[10rem]" animate={{ x: [0, -60, 40, 0], y: [0, 20, 80, 0], rotate: [0, -90, -180, -360] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="gradient-blob gradient-blob--tertiary bottom-[-10rem] left-[35%]" animate={{ x: [0, 45, -45, 0], y: [0, -45, 20, 0], rotate: [0, 90, 180, 270] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} />
        <div className="masked-grid absolute inset-0" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(59,130,246,0.18)]">PV</span>
            <span className="hidden sm:block">Prashant Vishvakarma</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link text-sm text-slate-200 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunMedium size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 lg:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/10 bg-slate-950/85 px-5 py-4 backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="text-sm text-slate-200" onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" ref={heroRef} className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div style={{ y: heroY, opacity: heroOpacity }} initial="hidden" animate="visible" variants={sectionVariants}>
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                <Sparkles size={14} />
                Open to internships &amp; freelance
              </div>
              <h1 className="mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl lg:text-8xl">
                Building real-world web apps as a 3rd year BCA student.
              </h1>
              <div className="mt-6 h-10 text-lg text-slate-300 sm:text-xl">
                <span>I am a </span>
                <span className="font-medium text-cyan-300">{typedText}</span>
                <span className="typing-caret">|</span>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                I'm Prashant Vishvakarma, a BCA student heading into my 4th year. I build full-stack MERN applications — from bus booking platforms to e-commerce stores — and ship them live.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <MagneticButton href="#contact" className="ripple-button inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-4 text-sm font-medium text-white shadow-[0_0_50px_rgba(59,130,246,0.35)] transition hover:scale-[1.02]">
                  Hire Me
                  <ArrowRight size={16} />
                </MagneticButton>
                <MagneticButton href="#projects" className="ripple-button inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-medium text-white backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
                  View Projects
                  <ExternalLink size={16} />
                </MagneticButton>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} className="social-pill" aria-label={label}>
                    <Icon size={18} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div style={{ y: heroCardY }} className="relative">
              <motion.div
                className="hero-orb"
                animate={{ y: [0, -18, 0], rotate: [0, 8, -6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <TiltCard className="relative mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl shadow-depth">
                <div className="gradient-border rounded-[1.75rem] p-[1px]">
                  <div className="rounded-[1.7rem] bg-slate-950/80 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Featured Identity</p>
                        <h3 className="mt-3 text-2xl font-semibold text-white">Prashant Vishvakarma</h3>
                        <p className="mt-2 text-sm text-slate-300">BCA student, MERN developer, and project builder.</p>
                      </div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-lg font-semibold text-white shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                        PV
                      </div>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Focus</p>
                        <p className="mt-3 text-base font-medium text-white">MERN stack apps with clean UI and real functionality.</p>
                      </div>
                      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Education</p>
                        <p className="mt-3 text-base font-medium text-white">BCA — entering 4th year.</p>
                      </div>
                    </div>

                    <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10 p-5">
                      <div className="flex items-center justify-between text-sm text-slate-300">
                        <span>Current learning momentum</span>
                        <span>High</span>
                      </div>
                      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-violet-500"
                          initial={{ width: 0 }}
                          whileInView={{ width: '92%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <Counter key={stat.label} {...stat} />
            ))}
          </div>
        </section>

        <motion.section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="About Me"
              title="A BCA student who builds and ships real full-stack projects, not just assignments."
              description="I'm Prashant Vishvakarma, currently in my 3rd year of BCA and heading into my 4th. I learn by building — every project I take on is deployed live and solves a real problem."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="glass-card rounded-[2rem] p-6 shadow-depth sm:col-span-2">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Approach</p>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  I combine what I learn in my BCA coursework with hands-on MERN stack development. Every project I build is deployed live — not just a local demo.
                </p>
              </div>
              <div className="glass-card rounded-[2rem] p-6 shadow-depth">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Specialty</p>
                <p className="mt-4 text-base leading-8 text-slate-300">Full-stack web apps using React, Node.js, Express, and MongoDB with clean UI and real-world features.</p>
              </div>
              <div className="glass-card rounded-[2rem] p-6 shadow-depth">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Mindset</p>
                <p className="mt-4 text-base leading-8 text-slate-300">I believe in learning by doing. Shipping projects, getting feedback, and improving — that's how I grow as a developer.</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading
              eyebrow="Skills"
              title="MERN stack skills built through real projects, not just tutorials."
              description="These are the technologies I actively use to build and ship full-stack applications. Each skill level reflects hands-on project experience."
            />
            <div className="grid gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="glass-card rounded-[1.75rem] p-5 shadow-depth"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                >
                  <div className="mb-4 flex items-center justify-between text-sm text-slate-300">
                    <span className="font-medium text-white">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-violet-500 shadow-[0_0_25px_rgba(59,130,246,0.35)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: index * 0.08, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}

              <div className="flex flex-wrap gap-3 pt-3">
                {techStack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40 hover:text-white">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={sectionVariants}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Projects"
              title="Live projects built with the MERN stack and deployed for real users."
              description="These aren’t just practice apps — they’re fully deployed, functional products covering booking, e-commerce, and travel community use cases."
            />
            <a href="#contact" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">Let’s build something together</a>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <TiltCard key={project.title} className="group h-full">
                <motion.article
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className="project-card h-full rounded-[2rem] p-5 shadow-depth"
                >
                  <div className="project-surface relative h-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/70 p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.22),transparent_30%)] opacity-0 transition duration-500 group-hover:opacity-100" />
                    <div className="relative flex h-full flex-col">
                      <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-cyan-300">{project.category}</span>
                        <span className="text-sm text-slate-400">{project.metrics}</span>
                      </div>
                      <h3 className="mt-6 text-2xl font-semibold text-white transition duration-300 group-hover:text-cyan-200">{project.title}</h3>
                      <p className="mt-4 flex-1 text-base leading-7 text-slate-300">{project.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">{item}</span>
                        ))}
                      </div>
                      <div className="mt-8 flex items-center gap-3">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ripple-button inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-300/50 hover:bg-white/10">
                          Live Demo
                          <ExternalLink size={15} />
                        </a>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:text-white">
                          GitHub
                          <Github size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </TiltCard>
            ))}
          </div>
        </motion.section>

        <motion.section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <SectionHeading
            eyebrow="Services"
            title="What I can build for you as a MERN stack developer."
            description="From frontend interfaces to full-stack applications, here's what I bring to the table as a developer actively building and shipping projects."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  className="glass-card rounded-[2rem] p-6 shadow-depth"
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/25 text-cyan-200 shadow-[0_0_25px_rgba(59,130,246,0.18)]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-4 text-base leading-7 text-slate-300">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section id="timeline" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <SectionHeading
            eyebrow="Timeline"
            title="My journey from starting BCA to shipping live full-stack projects."
            description="A snapshot of my academic path and the real-world development experience I've built alongside it."
          />

          <div className="relative mt-12 grid gap-6 before:absolute before:left-5 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className={`relative md:grid md:grid-cols-2 ${index % 2 === 0 ? '' : ''}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65 }}
                >
                  <div className={`md:px-10 ${index % 2 === 0 ? 'md:text-right' : 'md:col-start-2 md:text-left'}`}>
                    <div className="glass-card inline-block rounded-[1.75rem] p-6 text-left shadow-depth md:max-w-md">
                      <span className="text-xs uppercase tracking-[0.35em] text-cyan-300">{item.year}</span>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{item.org}</p>
                      <p className="mt-4 text-base leading-7 text-slate-300">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-5 top-8 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950 text-cyan-200 shadow-[0_0_25px_rgba(56,189,248,0.2)] md:left-1/2">
                    <Icon size={18} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section id="testimonials" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <SectionHeading
            eyebrow="Testimonials"
            title="What people say about working with me and the projects I've built."
            description="Feedback from clients and peers on the projects I've shipped and the quality of work I deliver."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_220px]">
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-8 shadow-depth">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[activeTestimonial].name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="text-2xl leading-10 text-white sm:text-3xl">“{testimonials[activeTestimonial].quote}”</p>
                  <div className="mt-8">
                    <p className="text-lg font-medium text-white">{testimonials[activeTestimonial].name}</p>
                    <p className="mt-1 text-sm text-slate-400">{testimonials[activeTestimonial].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex flex-row gap-3 lg:flex-col">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveTestimonial(index)}
                  className={`rounded-[1.5rem] border px-5 py-4 text-left transition ${
                    activeTestimonial === index
                      ? 'border-cyan-300/40 bg-cyan-400/10 text-white shadow-[0_0_30px_rgba(56,189,248,0.12)]'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20'
                  }`}
                >
                  <p className="font-medium">{item.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-400">{item.role}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Contact"
              title="Looking for a MERN stack developer for your project or internship?"
              description="I'm open to freelance projects, internships, and collaborations. If you have something to build, let's talk."
            />
            <form className="glass-card rounded-[2rem] p-6 shadow-depth">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="sm:col-span-1">
                  <span className="mb-2 block text-sm text-slate-300">Name</span>
                  <input type="text" placeholder="Your name" className="form-input" />
                </label>
                <label className="sm:col-span-1">
                  <span className="mb-2 block text-sm text-slate-300">Email</span>
                  <input type="email" placeholder="you@example.com" className="form-input" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm text-slate-300">Project Type</span>
                  <input type="text" placeholder="Portfolio, freelance project, internship..." className="form-input" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm text-slate-300">Message</span>
                  <textarea rows="5" placeholder="Tell me what you want to build." className="form-input min-h-36 resize-none" />
                </label>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">I usually reply within 24 hours. Open to freelance work and internships.</p>
                <MagneticButton href="mailto:hello@example.com" className="ripple-button inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-[0_0_35px_rgba(59,130,246,0.35)]">
                  Start a Conversation
                  <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">© 2026 Prashant Vishvakarma. Built with React, Tailwind CSS, and Framer Motion.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 hover:text-white">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      <motion.a
        href="#home"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: showScrollTop ? 1 : 0, y: showScrollTop ? 0 : 30 }}
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950/75 text-cyan-200 shadow-[0_0_30px_rgba(56,189,248,0.15)] backdrop-blur-xl transition hover:-translate-y-1"
        aria-label="Scroll to top"
      >
        <ChevronUp size={20} />
      </motion.a>
    </div>
  );
}

export default App;
