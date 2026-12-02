import React, { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { experiences } from '../../../data/experience';
import { Container } from '../../common/Container';
import { SectionHeader } from '../../common/SectionHeader';
import { Badge } from '../../common/Badge';

export const Experience: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  const activeExp = experiences[activeIndex];

  // Scroll-in reveal for the split showcase
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.exp-rail-item', {
          x: -20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.exp-showcase',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.exp-detail-panel', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.exp-showcase',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  // Smooth content transition when switching roles
  useGSAP(
    () => {
      if (!hasInteracted.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.exp-detail-animate',
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    },
    { scope: detailRef, dependencies: [activeIndex] }
  );

  const handleSelect = (idx: number, shouldScrollMobile = false) => {
    if (idx !== activeIndex) {
      hasInteracted.current = true;
      setActiveIndex(idx);
    }

    if (shouldScrollMobile && window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} id="experience" className="py-12 sm:py-16 border-t border-neutral-200 dark:border-white/5 relative">
      <Container>
        <SectionHeader
          badge="Career Journey"
          badgeIcon="mdi:briefcase-outline"
          title="Work Experience"
          subtitle="My professional path, milestones, and development contributions."
        />

        <div className="exp-showcase grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Column: Interactive Numbered Role Selector Rail */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 h-full">
            {experiences.map((exp, index) => {
              const isActive = index === activeIndex;
              const isCurrent = exp.period.toLowerCase().includes('present');
              const [companyName] = exp.company.split('·').map((s) => s.trim());

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelect(index, true)}
                  className={`exp-rail-item group relative w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-white/10 border-indigo-500/50 dark:border-indigo-400/50 shadow-md ring-1 ring-indigo-500/15'
                      : 'bg-neutral-50/70 dark:bg-white/[0.02] border-neutral-200/80 dark:border-white/5 hover:bg-white dark:hover:bg-white/[0.06] hover:border-neutral-300 dark:hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-sm sm:text-base font-heading font-semibold truncate transition-colors ${
                            isActive
                              ? 'text-indigo-600 dark:text-indigo-400'
                              : 'text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-950 dark:group-hover:text-white'
                          }`}
                        >
                          {exp.role}
                        </h3>
                        {isCurrent && (
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500"
                            title="Current role"
                          />
                        )}
                      </div>
                      <p className="text-xs font-body truncate mt-0.5 text-neutral-500 dark:text-neutral-400">
                        {companyName}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`text-[11px] font-body font-medium transition-colors ${
                          isActive
                            ? 'text-neutral-700 dark:text-neutral-200'
                            : 'text-neutral-500 dark:text-neutral-400'
                        }`}
                      >
                        {exp.period}
                      </span>
                      <Icon
                        icon="mdi:chevron-right"
                        className={`w-4 h-4 transition-all duration-200 ${
                          isActive
                            ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                            : 'text-neutral-400 dark:text-neutral-500 group-hover:translate-x-0.5'
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Editorial Role Detail Stage */}
          <div className="lg:col-span-7">
            <div
              ref={detailRef}
              className="exp-detail-panel scroll-mt-24 relative h-full rounded-3xl bg-white/90 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Corner Glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl" />

              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="exp-detail-animate flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-neutral-200 dark:border-white/10">
                  <div>
                    {activeExp.period.toLowerCase().includes('present') && (
                      <div className="mb-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-body font-medium text-emerald-600 dark:text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Current Role
                        </span>
                      </div>
                    )}

                    <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-neutral-950 dark:text-white tracking-tight">
                      {activeExp.role}
                    </h3>
                    <p className="text-sm font-body font-medium text-neutral-600 dark:text-neutral-300 mt-1.5 flex items-center gap-2">
                      <Icon icon="mdi:domain" className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{activeExp.company}</span>
                    </p>
                  </div>

                  <span className="text-xs font-body font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20 w-fit shrink-0">
                    {activeExp.period}
                  </span>
                </div>

                {/* Contributions */}
                <div className="space-y-3">
                  <p className="exp-detail-animate text-xs font-heading font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    Key Contributions &amp; Impact
                  </p>
                  <ul className="space-y-3">
                    {activeExp.description.map((point, idx) => (
                      <li
                        key={idx}
                        className="exp-detail-animate flex items-start gap-3 text-sm sm:text-base font-body text-neutral-600 dark:text-neutral-300 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Technologies + Step Controls */}
              <div className="relative z-10 pt-6 mt-6 border-t border-neutral-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="exp-detail-animate flex flex-wrap gap-1.5">
                  {activeExp.technologies.map((tech) => (
                    <Badge key={tech} label={tech} variant="outline" />
                  ))}
                </div>

                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => handleSelect((activeIndex - 1 + experiences.length) % experiences.length)}
                    aria-label="Previous experience"
                    className="p-2 rounded-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-300 dark:hover:border-white/25 transition-all cursor-pointer"
                  >
                    <Icon icon="mdi:chevron-left" className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect((activeIndex + 1) % experiences.length)}
                    aria-label="Next experience"
                    className="p-2 rounded-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-300 dark:hover:border-white/25 transition-all cursor-pointer"
                  >
                    <Icon icon="mdi:chevron-right" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
