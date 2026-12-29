import { useState } from 'react';
import { Image as ImageIcon, Monitor } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Displays local project media from /public/assets/projects/.
 * When the screenshot file has not yet been provided, displays an honest architectural asset slot
 * rather than generating fake mock screenshots.
 */
export function ProjectMediaFrame({
  src,
  alt,
  projectNumber,
  projectTitle,
  category,
  aspectClass = 'aspect-[16/10]',
  className = '',
  loading = 'lazy',
  contain = false,
}) {
  const [missing, setMissing] = useState(false);
  const { t } = useLanguage();

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#94A3B8]/20 bg-[#030C27] ${aspectClass} ${className}`}
    >
      {!missing && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setMissing(true)}
          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
            contain ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6 bg-[#030C27]">
          {/* Subtle architectural blueprint frame */}
          <div className="flex items-center justify-between border-b border-[#94A3B8]/15 pb-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5CE6FF]">
              <Monitor className="h-4 w-4" />
              <span>{projectNumber ? `PROJECT ${projectNumber}` : 'PORTFOLIO ASSET'}</span>
            </div>
            <span className="rounded-full border border-[#5CE6FF]/30 px-2.5 py-0.5 text-[11px] text-[#94A3B8]">
              {category}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center py-4 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#5CE6FF]/30 text-[#5CE6FF]">
              <ImageIcon className="h-6 w-6" />
            </div>
            <p className="font-heading text-base sm:text-lg font-semibold text-white">
              {projectTitle}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {t.portfolio.screenshotPendingTitle}
            </p>
            <code className="mt-2 rounded border border-[#94A3B8]/20 px-2.5 py-1 text-[11px] text-[#5CE6FF] break-all">
              public{src}
            </code>
          </div>

          <div className="flex items-center justify-between border-t border-[#94A3B8]/15 pt-2.5 text-[11px] text-[#94A3B8]/80">
            <span>{t.portfolio.screenshotPendingHint}</span>
            <span className="text-[#5CE6FF]">PNG / JPG / WEBP</span>
          </div>
        </div>
      )}
    </div>
  );
}
