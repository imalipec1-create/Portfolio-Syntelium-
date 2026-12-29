import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  WifiOff,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { ProjectMediaFrame } from '../components/ProjectMediaFrame';
import { TechLogo } from '../components/TechLogo';
import { companyInfo } from '../data/company';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { technologiesData } from '../data/technologies';
import { processSteps } from '../data/process';
import { whyChooseUsData } from '../data/whyChooseUs';
import { useLanguage } from '../context/LanguageContext';
import { useNetwork } from '../context/NetworkContext';

const TOTAL_SLIDES = 10;

export function PresentationPage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const navigate = useNavigate();
  const { t, pick } = useLanguage();
  const { isOnline } = useNetwork();

  const exitPresentation = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    navigate('/');
  }, [navigate]);

  const nextSlide = useCallback(() => {
    setSlideIndex((prev) => (prev + 1) % TOTAL_SLIDES);
  }, []);

  const prevSlide = useCallback(() => {
    setSlideIndex((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard arrow navigation & Escape to exit
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitPresentation();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === ' ') {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exitPresentation, nextSlide, prevSlide]);

  // Optional auto-playback every 7 seconds
  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 7000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const posProject = projectsData[0];

  const renderSlide = () => {
    switch (slideIndex) {
      // Slide 1: Company Introduction
      case 0:
        return (
          <div className="flex flex-col justify-center gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#5CE6FF]/40 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#5CE6FF]">
              {t.hero.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] text-white max-w-5xl">
              {t.presentation.slides.introTitle}
            </h1>
            <p className="max-w-3xl text-lg sm:text-2xl leading-relaxed text-[#94A3B8]">
              {t.hero.description}
            </p>
            <div className="mt-4 grid max-w-3xl gap-4 sm:grid-cols-3">
              {t.hero.pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="rounded-xl border border-[#5CE6FF]/30 px-4 py-3 text-sm sm:text-base font-semibold text-white"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 2: Global Business Focus
      case 1:
        return (
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.marketsTitle}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {['whoWeAre', 'mission', 'vision'].map((key) => (
                <div key={key} className="rounded-2xl border border-[#94A3B8]/20 p-6">
                  <h3 className="font-heading text-xl font-bold text-[#5CE6FF]">
                    {t.about.cards[key].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                    {t.about.cards[key].body}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#5CE6FF]/30 p-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {companyInfo.targetMarkets.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-[#94A3B8]/20 px-3 py-3 text-center"
                  >
                    <p className="font-mono text-xs font-bold text-[#5CE6FF]">{m.code}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{pick(m)}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs sm:text-sm text-[#94A3B8]">
                {pick(companyInfo.registration)} — {pick(companyInfo.officeDisclosure)}
              </p>
            </div>
          </div>
        );

      // Slide 3: Our Expertise
      case 2:
        return (
          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.expertise.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.expertiseTitle}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicesData.map((s, idx) => (
                <div key={s.id} className="rounded-2xl border border-[#94A3B8]/20 p-5">
                  <span className="font-mono text-xs font-bold text-[#5CE6FF]">0{idx + 1}</span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-white">
                    {pick(s.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                    {pick(s.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 4: Featured Projects
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.portfolio.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.projectsTitle}
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectsData.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#94A3B8]/20 p-4"
                >
                  <div>
                    <ProjectMediaFrame
                      src={p.screenshots[0]?.src}
                      alt={pick(p.screenshots[0]?.caption) || pick(p.title)}
                      contain={p.screenshots[0]?.contain}
                      projectNumber={p.id}
                      projectTitle={pick(p.title)}
                      category={pick(p.categoryLabel)}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-mono text-xs text-[#5CE6FF]">{p.id}</span>
                      <span className="rounded-full border border-[#5CE6FF]/35 px-2.5 py-0.5 text-[11px] text-white">
                        {pick(p.status)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-white">
                      {pick(p.title)}
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8] line-clamp-3">
                      {pick(p.shortDescription)}
                    </p>
                  </div>
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5CE6FF] hover:underline"
                    >
                      {!isOnline ? <WifiOff className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                      <span>{t.portfolio.liveDemo}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 5: RFID POS System (Genzo Arena)
      case 4:
        return (
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-[#5CE6FF]/40 px-3 py-1 text-xs font-semibold text-[#5CE6FF]">
                  {pick(posProject.status)}
                </span>
                <span className="text-xs text-[#94A3B8]">{pick(posProject.categoryLabel)}</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.posTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                {pick(posProject.overview)}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2">
                {pick(posProject.features).map((f) => (
                  <div key={f} className="flex items-start gap-2 text-xs sm:text-sm text-white">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {posProject.demoUrl && (
                <a
                  href={posProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4B8EFF] px-5 py-2.5 text-sm font-bold text-[#07142C]"
                >
                  <span>{t.portfolio.liveDemo}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="lg:col-span-6">
              <ProjectMediaFrame
                src={posProject.screenshots[0]?.src}
                contain={posProject.screenshots[0]?.contain}
                alt={pick(posProject.screenshots[0]?.caption) || pick(posProject.title)}
                projectNumber={posProject.id}
                projectTitle={pick(posProject.title)}
                category={pick(posProject.categoryLabel)}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        );

      // Slide 6: AI Solutions
      case 5:
        return (
          <div className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                  {t.ai.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                  {t.presentation.slides.aiTitle}
                </h2>
              </div>
              <span className="rounded-full border border-[#5CE6FF]/40 px-4 py-1.5 text-xs font-semibold text-[#5CE6FF]">
                {t.ai.demoBadge}
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.ai.capabilities.map((cap) => (
                <div key={cap.id} className="rounded-2xl border border-[#94A3B8]/20 p-6">
                  <h3 className="font-heading text-xl font-bold text-[#5CE6FF]">{cap.title}</h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 7: Technology Stack
      case 6:
        return (
          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.technologies.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.techTitle}
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
              {technologiesData.map((tech) => (
                <div
                  key={tech.id}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#94A3B8]/20 p-3 text-center"
                >
                  <TechLogo id={tech.id} className="h-8 w-8" />
                  <p className="font-heading text-xs sm:text-sm font-bold text-white">
                    {tech.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 8: Development Process
      case 7:
        return (
          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.process.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.processTitle}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div key={step.number} className="rounded-2xl border border-[#94A3B8]/20 p-5">
                  <span className="font-mono text-sm font-bold text-[#5CE6FF]">{step.number}</span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-white">
                    {pick(step.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                    {pick(step.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 9: Why Choose Us
      case 8:
        return (
          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.whyUs.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.whyTitle}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseUsData.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#94A3B8]/20 p-5">
                  <h3 className="font-heading text-lg font-bold text-[#5CE6FF]">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                    {pick(item.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      // Slide 10: Contact & QR Code
      case 9:
      default:
        return (
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5CE6FF]">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white">
                {t.presentation.slides.contactTitle}
              </h2>
              <p className="max-w-xl text-base sm:text-lg text-[#94A3B8]">
                {t.contact.subtitle}
              </p>
              <div className="space-y-2 pt-2 text-base sm:text-lg">
                <p className="font-semibold text-[#5CE6FF]">{companyInfo.email}</p>
                <p className="text-white">{companyInfo.website}</p>
                <p className="text-sm text-[#94A3B8]">{pick(companyInfo.registration)}</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#5CE6FF]/40 p-8 text-center lg:col-span-5">
              <QRCodeSVG
                value={companyInfo.website}
                size={200}
                bgColor="#030C27"
                fgColor="#FFFFFF"
                level="M"
              />
              <p className="mt-5 font-heading text-lg font-bold text-white">
                {t.contact.qrTitle}
              </p>
              <p className="mt-1 text-sm text-[#5CE6FF]">{companyInfo.website}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030C27] text-white overflow-y-auto">
      {/* Top Presentation Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#94A3B8]/15 px-6 py-4">
        <BrandLogo size="sm" />

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-block rounded-full border border-[#94A3B8]/20 px-3 py-1 text-xs text-[#94A3B8]">
            {t.presentation.slideLabel} {slideIndex + 1} {t.presentation.of} {TOTAL_SLIDES}
          </span>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#5CE6FF]/40 px-3 py-1.5 text-xs font-semibold text-[#5CE6FF] hover:bg-[#5CE6FF]/10 cursor-pointer"
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoPlay ? t.presentation.pause : t.presentation.play}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center justify-center rounded-lg border border-[#94A3B8]/25 p-2 text-[#94A3B8] hover:border-[#5CE6FF] hover:text-white cursor-pointer"
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={exitPresentation}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#94A3B8]/30 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#5CE6FF] hover:text-[#5CE6FF] cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span>{t.presentation.exit}</span>
          </button>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-8 sm:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Controls & Progress */}
      <footer className="border-t border-[#94A3B8]/15 px-6 py-4">
        {/* Progress Bar */}
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[#94A3B8]/15">
          <div
            className="h-full bg-[#5CE6FF] transition-all duration-300"
            style={{ width: `${((slideIndex + 1) / TOTAL_SLIDES) * 100}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#94A3B8]">{t.presentation.keyboardHint}</p>

          {/* Slide Dots */}
          <div className="hidden md:flex items-center gap-2">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex ? 'w-7 bg-[#5CE6FF]' : 'w-2 bg-[#94A3B8]/30 hover:bg-[#94A3B8]/60'
                }`}
              />
            ))}
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#94A3B8]/25 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:border-[#5CE6FF] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.presentation.previous}</span>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4B8EFF] px-4 py-2 text-xs sm:text-sm font-bold text-[#07142C] hover:opacity-90 cursor-pointer"
            >
              <span>{t.presentation.next}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
