import React, { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { gsap, ScrollTrigger, useGSAP } from '../../../lib/gsap';
import { seriousProjects } from '../../../data/projects';
import type { ProjectCategory } from '../../../types';
import { Container } from '../../common/Container';
import { SectionHeader } from '../../common/SectionHeader';
import { Card } from '../../common/Card';
import { Badge } from '../../common/Badge';

const categories: ProjectCategory[] = ['All', 'Full Stack', 'Frontend'];

interface ProjectsProps {
  onOpenLearningProjects?: () => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenLearningProjects }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  const filteredProjects =
    selectedCategory === 'All'
      ? seriousProjects
      : seriousProjects.filter((project) => project.category === selectedCategory);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!hasInteractedRef.current) {
          gsap.from('.project-card', {
            y: 30,
            scale: 0.96,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
              once: true,
            },
          });
        } else {
          gsap.fromTo(
            '.project-card',
            { y: 20, scale: 0.96, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: 0.07,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
          ScrollTrigger.refresh();
        }
      });
    },
    { scope: gridRef, dependencies: [selectedCategory] }
  );

  const handleCategoryChange = (cat: ProjectCategory) => {
    hasInteractedRef.current = true;
    setSelectedCategory(cat);
  };

  return (
    <section ref={sectionRef} id="projects" className="py-12 sm:py-16 border-t border-neutral-200 dark:border-white/5 relative">
      <Container>
        <SectionHeader
          badge="Portfolio"
          badgeIcon="mdi:folder-multiple-outline"
          title="Featured Projects"
          subtitle="Explore some of the web platforms, applications, and tools I have developed."
        />

        {/* Filter buttons */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-body font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-md font-semibold'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-950 dark:bg-white/5 dark:text-neutral-400 dark:hover:text-white border border-neutral-200 dark:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="project-card flex flex-col h-full group">
              {/* Card top banner / preview image */}
              <div className="h-44 rounded-xl bg-[#0b0f14] border border-neutral-200 dark:border-white/10 relative overflow-hidden mb-5">
                <img
                  src={project.image || '/newlogo.jpeg'}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-wider font-semibold text-white">
                  {project.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-heading font-medium text-neutral-950 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-body font-normal text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag} label={tag} variant="secondary" />
                    ))}
                  </div>

                  {/* Actions (Demo & GitHub) */}
                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-white/10">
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

        {/* Clean Text Link to Learning Projects Page */}
        {onOpenLearningProjects && (
          <div className="mt-8 text-center">
            <p className="text-sm font-body text-neutral-500 dark:text-neutral-400">
              Want to explore my earlier practice builds?{' '}
              <button
                type="button"
                onClick={onOpenLearningProjects}
                className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4 cursor-pointer group"
              >
                <span>See learning projects</span>
                <Icon
                  icon="lucide:arrow-up-right"
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </p>
          </div>
        )}
      </Container>
    </section>
  );
};
