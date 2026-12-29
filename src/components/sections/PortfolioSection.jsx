import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, ExternalLink, WifiOff } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { ProjectMediaFrame } from '../ProjectMediaFrame';
import { projectCategories, projectsData } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useNetwork } from '../../context/NetworkContext';

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { t, pick } = useLanguage();
  const { isOnline } = useNetwork();

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter((project) => project.filterCategories.includes(selectedCategory));

  return (
    <section
      id="portfolio"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.portfolio.eyebrow}
          title={t.portfolio.title}
          subtitle={t.portfolio.subtitle}
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Project categories">
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#4B8EFF] bg-[#4B8EFF] text-[#07142C]'
                    : 'border-[#94A3B8]/20 text-[#94A3B8] hover:border-[#5CE6FF]/60 hover:text-white'
                }`}
              >
                {pick(cat)}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#94A3B8]/15 p-10 text-center text-[#94A3B8]">
            {t.portfolio.noProjectsInCategory}
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const isUnderDev = project.status.code === 'under-development';
              const features = project.implementedFeatures
                ? pick(project.implementedFeatures).slice(0, 4)
                : pick(project.features).slice(0, 4);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#94A3B8]/20 p-5 sm:p-7 transition-colors hover:border-[#5CE6FF]/55"
                >
                  <div>
                    {/* Large Real Screenshot Slot */}
                    <Link to={`/projects/${project.slug}`} className="block">
                      <ProjectMediaFrame
                        src={project.screenshots[0]?.src}
                        alt={pick(project.screenshots[0]?.caption) || pick(project.title)}
                        contain={project.screenshots[0]?.contain}
                        projectNumber={project.id}
                        projectTitle={pick(project.title)}
                        category={pick(project.categoryLabel)}
                      />
                    </Link>

                    {/* Meta Row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                        {project.id} — {pick(project.categoryLabel)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                          project.status.code === 'live'
                            ? 'border-[#5CE6FF]/60 text-[#5CE6FF]'
                            : isUnderDev
                            ? 'border-[#94A3B8]/40 text-white'
                            : 'border-[#94A3B8]/25 text-[#94A3B8]'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5CE6FF]" />
                        <span>{pick(project.status)}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold text-white">
                      {pick(project.title)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {pick(project.shortDescription)}
                    </p>

                    {project.ongoingNote && (
                      <div className="mt-3.5 rounded-xl border border-[#5CE6FF]/25 px-3.5 py-2.5 text-xs text-[#94A3B8]">
                        {pick(project.ongoingNote)}
                      </div>
                    )}

                    {/* Highlighted Features */}
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#94A3B8]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5CE6FF]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {isUnderDev && project.plannedFeatures && (
                      <div className="mt-3 flex items-center gap-2 text-xs text-[#94A3B8]/80">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#5CE6FF]" />
                        <span>
                          {t.portfolio.plannedLabel}: {pick(project.plannedFeatures).join(' • ')}
                        </span>
                      </div>
                    )}

                    {/* Tech Stack Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#94A3B8]/20 px-2.5 py-1 text-[11px] font-medium text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#94A3B8]/15 pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#4B8EFF] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#07142C] transition-opacity hover:opacity-90"
                    >
                      <span>{t.portfolio.viewCaseStudy}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#94A3B8]/25 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#5CE6FF] hover:text-[#5CE6FF]"
                      >
                        {!isOnline ? (
                          <WifiOff className="h-4 w-4 text-[#5CE6FF]" />
                        ) : (
                          <ExternalLink className="h-4 w-4 text-[#5CE6FF]" />
                        )}
                        <span>{t.portfolio.liveDemo}</span>
                      </a>
                    ) : project.demoUrl === '' && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#94A3B8]/15 px-3.5 py-2 text-xs text-[#94A3B8]">
                        {t.portfolio.demoUnavailable}
                      </span>
                    )}

                    {project.demoUrl && !isOnline && (
                      <span className="w-full text-[11px] text-[#5CE6FF]">
                        {t.portfolio.offlineNotice}
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
