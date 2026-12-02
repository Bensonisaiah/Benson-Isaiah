import React, { useRef } from 'react';
import { Icon } from '@iconify/react';
import { gsap, useGSAP } from '../../lib/gsap';
import { learningProjects } from '../../data/projects';
import { Container } from '../common/Container';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

interface LearningProjectsPageProps {
  onBack: () => void;
}

export const LearningProjectsPage: React.FC<LearningProjectsPageProps> = ({ onBack }) => {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.lp-header', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.lp-card', {
          y: 26,
          scale: 0.97,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <section ref={pageRef} className="pt-28 sm:pt-36 pb-16 sm:pb-24 min-h-[80vh] relative">
      <Container>
        {/* Top Back Button & Page Header */}
        <div className="lp-header max-w-3xl mb-10 sm:mb-12 space-y-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-xs sm:text-sm font-body font-medium text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-300 dark:hover:border-white/25 shadow-sm transition-all cursor-pointer group"
          >
            <Icon
              icon="mdi:chevron-left"
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
            />
            <span>Back to Portfolio</span>
          </button>

          <div>
            <Badge label="Learning & Training" icon="mdi:code-tags" className="mb-3" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-neutral-950 dark:text-white mb-3">
              Learning Projects
            </h1>
            <p className="text-base sm:text-lg font-body text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Foundational builds, internship tasks, and technical challenges completed during{' '}
              <span className="font-medium text-neutral-900 dark:text-white">SIWES I</span> and{' '}
              <span className="font-medium text-neutral-900 dark:text-white">HNG</span> that shaped my engineering fundamentals.
            </p>
          </div>
        </div>

        {/* Learning Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningProjects.map((project) => (
            <Card key={project.id} className="lp-card flex flex-col h-full group">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-white/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Icon icon="mdi:code-braces" className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-body font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-white/5 px-2.5 py-1 rounded-full border border-neutral-200/80 dark:border-white/10">
                  {project.tags.includes('SIWES I') ? 'SIWES I' : 'HNG Task'}
                </span>
              </div>

              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-heading font-semibold text-neutral-950 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm font-body text-neutral-600 dark:text-neutral-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} label={tag} variant="secondary" />
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-neutral-200 dark:border-white/10">
                    {project.demoUrl && project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                      >
                        <Icon icon="mdi:open-in-new" className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                      >
                        <Icon icon="mdi:github" className="w-4 h-4" />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
