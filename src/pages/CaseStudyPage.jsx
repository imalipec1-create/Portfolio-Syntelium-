import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Target,
  WifiOff,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { servicesData } from '../data/services';
import { ProjectMediaFrame } from '../components/ProjectMediaFrame';
import { useLanguage } from '../context/LanguageContext';
import { useNetwork } from '../context/NetworkContext';

export function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, pick } = useLanguage();
  const { isOnline } = useNetwork();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIdx(0);
  }, [slug]);

  if (!project) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#030C27] px-4 text-center">
        <h1 className="font-heading text-3xl font-bold text-white">
          {t.caseStudy.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-[#94A3B8]">{t.caseStudy.notFoundBody}</p>
        <Link
          to="/#portfolio"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#4B8EFF] px-5 py-3 text-sm font-bold text-[#07142C]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.caseStudy.backToPortfolio}</span>
        </Link>
      </main>
    );
  }

  const screenshots = project.screenshots || [];
  const activeShot = screenshots[activeImageIdx] || screenshots[0];

  const narrativeBlocks = [
    { key: 'overview', title: t.caseStudy.overview, body: pick(project.overview) },
    { key: 'problem', title: t.caseStudy.businessProblem, body: pick(project.businessProblem) },
    { key: 'solution', title: t.caseStudy.proposedSolution, body: pick(project.proposedSolution) },
  ].filter((block) => Boolean(block.body));
  const hasObjectives = pick(project.objectives).length > 0;
  const hasTechStack = project.techStack.length > 0;

  const handleRequestSimilar = () => {
    const matchedService =
      project.filterCategories.includes('pos') || project.filterCategories.includes('software')
        ? pick(servicesData[0].title)
        : project.filterCategories.includes('ai')
        ? pick(servicesData[3].title)
        : project.filterCategories.includes('web-apps')
        ? pick(servicesData[2].title)
        : pick(servicesData[1].title);

    navigate('/#contact', { state: { preselectedService: matchedService } });
  };

  return (
    <main className="min-h-screen bg-[#030C27] py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Back Link */}
        <Link
          to="/#portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#5CE6FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.caseStudy.backToPortfolio}</span>
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-col gap-6 border-b border-[#94A3B8]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5CE6FF]">
                PROJECT {project.id}
              </span>
              <span className="rounded-full border border-[#5CE6FF]/40 px-3 py-0.5 text-xs font-semibold text-[#5CE6FF]">
                {pick(project.status)}
              </span>
              <span className="text-xs text-[#94A3B8]">{pick(project.categoryLabel)}</span>
            </div>
            <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-white">
              {pick(project.title)}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
              {pick(project.shortDescription)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#5CE6FF]/50 px-5 py-3 text-sm font-semibold text-[#5CE6FF] transition-colors hover:bg-[#5CE6FF]/10"
              >
                {!isOnline ? <WifiOff className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                <span>{t.caseStudy.liveDemo}</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleRequestSimilar}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4B8EFF] px-5 py-3 text-sm font-bold text-[#07142C] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <span>{t.caseStudy.requestSimilar}</span>
            </button>
          </div>
        </div>

        {project.demoUrl && !isOnline && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#5CE6FF]/40 px-4 py-3 text-xs sm:text-sm text-[#5CE6FF]">
            <WifiOff className="h-4 w-4 shrink-0" />
            <span>{t.caseStudy.offlineWarning}</span>
          </div>
        )}

        {project.ongoingNote && (
          <div className="mt-5 rounded-xl border border-[#94A3B8]/20 px-4 py-3 text-xs sm:text-sm text-[#94A3B8]">
            {pick(project.ongoingNote)}
          </div>
        )}

        {/* Interactive Gallery */}
        <section className="mt-10" aria-label={t.caseStudy.gallery}>
          <h2 className="mb-4 font-heading text-lg font-bold text-white">
            {t.caseStudy.gallery}
          </h2>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeShot?.src || 'empty'}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectMediaFrame
                src={activeShot?.src}
                contain={activeShot?.contain}
                alt={pick(activeShot?.caption) || pick(project.title)}
                projectNumber={project.id}
                projectTitle={pick(project.title)}
                category={pick(project.categoryLabel)}
                aspectClass="aspect-[16/9]"
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>

          {activeShot?.caption && (
            <p className="mt-2.5 text-xs sm:text-sm text-[#94A3B8]">{pick(activeShot.caption)}</p>
          )}

          {screenshots.length > 1 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`rounded-xl border p-2 text-start transition-colors cursor-pointer ${
                    idx === activeImageIdx
                      ? 'border-[#5CE6FF] bg-[#5CE6FF]/10'
                      : 'border-[#94A3B8]/20 hover:border-[#5CE6FF]/50'
                  }`}
                >
                  <ProjectMediaFrame
                    src={shot.src}
                    contain={shot.contain}
                    alt={pick(shot.caption)}
                    projectNumber={project.id}
                    projectTitle={`View ${idx + 1}`}
                    category={pick(project.title)}
                    aspectClass="aspect-[16/9]"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Overview, Problem, Solution — only sections with verified content are shown */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {narrativeBlocks.map((block) => (
            <div
              key={block.key}
              className={`rounded-2xl border border-[#94A3B8]/20 p-6 ${
                narrativeBlocks.length === 1 ? 'md:col-span-3' : ''
              }`}
            >
              <h2 className="font-heading text-lg font-bold text-[#5CE6FF]">{block.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{block.body}</p>
            </div>
          ))}
        </div>

        {/* Objectives & Features */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {(hasObjectives || hasTechStack) && (
          <div className="rounded-2xl border border-[#94A3B8]/20 p-6 lg:col-span-5">
            {hasObjectives && (
              <>
                <div className="flex items-center gap-2 text-[#5CE6FF]">
                  <Target className="h-5 w-5" />
                  <h2 className="font-heading text-lg font-bold text-white">
                    {t.caseStudy.objectives}
                  </h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {pick(project.objectives).map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5CE6FF]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {hasTechStack && (
            <div className={hasObjectives ? 'mt-7 border-t border-[#94A3B8]/15 pt-5' : ''}>
              <div className="flex items-center gap-2 text-[#5CE6FF]">
                <Layers className="h-4 w-4" />
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  {t.caseStudy.techStack}
                </h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#5CE6FF]/30 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            )}
          </div>
          )}

          <div
            className={`rounded-2xl border border-[#94A3B8]/20 p-6 ${
              hasObjectives || hasTechStack ? 'lg:col-span-7' : 'lg:col-span-12'
            }`}
          >
            <h2 className="font-heading text-lg font-bold text-white">{t.caseStudy.features}</h2>

            {project.implementedFeatures ? (
              <div className="mt-5 space-y-6">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                    {t.portfolio.implementedLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {pick(project.implementedFeatures).map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-[#94A3B8]/15 p-3 text-sm text-white"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    {t.portfolio.plannedLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {pick(project.plannedFeatures).map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-[#94A3B8]/15 p-3 text-sm text-[#94A3B8]"
                      >
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {pick(project.features).map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[#94A3B8]/15 p-3.5 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </main>
  );
}
