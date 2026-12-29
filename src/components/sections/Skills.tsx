import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Database, Layout, Wrench } from 'lucide-react';
import { skillCategories } from '../../data';
import { SectionHeader } from '../ui/SectionHeader';
import type { SkillCategory } from '../../types/portfolio';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  database: Database,
  brain: Brain,
  wrench: Wrench,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const tabs = [
    { id: 'all', label: 'All' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  const isSingle = visibleCategories.length === 1;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate overflow-hidden border-b border-[#E2E8F0] bg-[#FFFBF0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="skills-heading">
          <SectionHeader
            eyebrow="Skills & Stack"
            title="Technologies I Work With"
            description="Interactive skill tree grouped by domain—filter any branch to focus on a specific category. Editable in src/data/skills.ts with no fake percentages."
            align="center"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="mx-auto mb-12 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-1.5 shadow-xs sm:rounded-full">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isSelected}
                className={`relative rounded-xl px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:rounded-full ${
                  isSelected
                    ? 'bg-[#FFC107] font-semibold text-[#00171F]'
                    : 'text-[#5E6472] hover:text-[#00171F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Hierarchical Tree Graph */}
        <div className="flex flex-col items-center">
          {/* Root Node */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 inline-flex items-center gap-3 rounded-2xl border-2 border-[#FFC107] bg-[#00171F] px-6 py-3.5 text-[#FFFFFF] shadow-lg shadow-slate-900/10"
          >
            <Code2 className="h-5 w-5 text-[#FFC107]" aria-hidden="true" />
            <div className="text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC107]">
                Root Node
              </p>
              <p className="text-sm font-bold tracking-tight">Gaurav&apos;s Tech Stack</p>
            </div>
          </motion.div>

          {/* Main vertical trunk from Root to Branch Bar */}
          <div className="h-8 w-[2px] bg-[#FFC107]" aria-hidden="true" />

          {/* Desktop Horizontal Branch Rail (only when showing multiple branches) */}
          {!isSingle ? (
            <div className="relative hidden w-full max-w-6xl lg:block" aria-hidden="true">
              <div className="mx-auto h-[2px] w-[82%] bg-gradient-to-r from-[#E2E8F0] via-[#FFC107] to-[#E2E8F0]" />
            </div>
          ) : null}

          {/* Branch Columns */}
          <div
            className={`grid w-full gap-6 ${
              isSingle
                ? 'max-w-md grid-cols-1'
                : 'max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
            }`}
          >
            {visibleCategories.map((category, catIdx) => {
              const Icon = iconMap[category.iconName];
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, delay: catIdx * 0.05 }}
                  className="relative flex flex-col items-center"
                >
                  {/* Vertical drop stem from horizontal rail (desktop) */}
                  {!isSingle ? (
                    <div className="hidden h-6 w-[2px] bg-[#FFC107]/80 lg:block" aria-hidden="true" />
                  ) : null}

                  {/* Connector dot */}
                  <div
                    className="hidden h-2.5 w-2.5 -mt-1.5 rounded-full border-2 border-[#FFC107] bg-[#FFFFFF] lg:block"
                    aria-hidden="true"
                  />

                  {/* Category Node */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) => (prev === category.id ? 'all' : category.id))
                    }
                    className="group mt-1 flex w-full items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-left shadow-sm transition-all hover:border-[#FFC107] hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00171F] text-[#FFC107] transition-colors group-hover:bg-[#FFC107] group-hover:text-[#00171F]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#00171F]">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B45309]">
                        {category.skills.length}{' '}
                        {category.skills.length === 1 ? 'skill' : 'skills'}
                      </p>
                    </div>
                  </button>

                  {/* Sub-tree Vertical Trunk + Leaf Pills */}
                  <ul
                    aria-label={`${category.title} skills`}
                    className="relative mt-0 w-full space-y-2.5 pl-7 pt-3"
                  >
                    {/* Vertical trunk line running down left side of leaf nodes */}
                    <span
                      className="pointer-events-none absolute bottom-5 left-5 top-0 w-[2px] bg-[#E2E8F0]"
                      aria-hidden="true"
                    />

                    {category.skills.map((skill, skillIdx) => (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ x: 3 }}
                        transition={{
                          duration: 0.22,
                          delay: catIdx * 0.04 + skillIdx * 0.03,
                        }}
                        className="relative flex items-center"
                      >
                        {/* Horizontal branch connector tick */}
                        <span
                          className="pointer-events-none absolute -left-[7px] top-1/2 h-[2px] w-3 -translate-y-1/2 bg-[#FFC107]/80"
                          aria-hidden="true"
                        />
                        {/* Branch junction dot */}
                        <span
                          className="pointer-events-none absolute -left-[11px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#FFC107]"
                          aria-hidden="true"
                        />

                        <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-medium text-[#00171F] shadow-2xs transition-colors hover:border-[#FFC107] hover:bg-[#FFF6DC]">
                          {skill.name}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
