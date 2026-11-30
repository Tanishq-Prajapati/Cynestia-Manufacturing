import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type InsightArticle } from '../data/siteContent';
import { filterInsightsByCategory } from '../utils/assessmentLogic';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/SiteHeader';

interface InsightsPageProps {
  onNavigate: (route: PageRoute) => void;
}

type CategoryFilter = 'All' | InsightArticle['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Operational Strategy',
  'Process & Productivity',
  'Systems & Integration',
  'Practical AI in Manufacturing',
];

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    null
  );

  const visibleArticles = filterInsightsByCategory(selectedCategory);
  const activeArticle = visibleArticles.find(
    (a) => a.slug === activeArticleSlug
  );

  if (activeArticle) {
    return (
      <div>
        <article className="bg-[#F7F5EE] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <button
              type="button"
              onClick={() => setActiveArticleSlug(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#243D35] hover:text-[#B86F50] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to All Insights</span>
            </button>

            <header className="mt-8 max-w-3xl border-b border-[#292C29]/14 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#555954]">
                <span className="font-medium text-[#B86F50]">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readingTime}</span>
              </div>
              <h1 className="mt-4 font-editorial text-3xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
                {activeArticle.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#555954]">
                {activeArticle.subtitle}
              </p>
            </header>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Main Essay Column (Optimal 65-75ch reading width) */}
              <div className="max-w-2xl space-y-6 text-base leading-[1.78] text-[#292C29] lg:col-span-8">
                {activeArticle.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#243D35]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Editorial Margin Sidebar */}
              <aside className="lg:col-span-4">
                <Reveal delay={0.08} className="space-y-6">
                  <div className="border border-[#292C29]/14 bg-[#F0EDE4] p-6">
                    <h2 className="text-xs font-semibold tracking-wide text-[#243D35]">
                      Editorial Note
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                      {activeArticle.marginNote}
                    </p>
                  </div>

                  <div className="border border-[#292C29]/14 bg-[#F0EDE4] p-6">
                    <h2 className="text-xs font-semibold tracking-wide text-[#243D35]">
                      Key Executive Takeaways
                    </h2>
                    <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#292C29]">
                      {activeArticle.keyTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B86F50]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </aside>
            </div>
          </div>
        </article>

        <ConversionBanner
          title="Explore how these operational principles apply inside your facility."
          onNavigate={onNavigate}
        />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="architectural-grid-light border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
            Insights &amp; Resources
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
            Perspectives on manufacturing operations, strategy, and practical
            transformation.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555954] lg:text-lg">
            Briefings written for plant leaders, general managers, and
            executives evaluating how to improve throughput, operational
            visibility, and business systems without unnecessary disruption.
          </p>
        </div>
      </section>

      {/* Filter & Article Archive */}
      <section className="bg-[#F7F5EE] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div
            role="group"
            aria-label="Filter insights by topic"
            className="flex flex-wrap items-center gap-2 border-b border-[#292C29]/14 pb-6"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#243D35] bg-[#243D35] text-[#F0EDE4]'
                      : 'border-[#292C29]/15 bg-[#F0EDE4] text-[#555954] hover:text-[#292C29]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleArticles.map((article, idx) => (
              <Reveal
                key={article.slug}
                delay={idx * 0.06}
                className={`flex flex-col justify-between border border-[#292C29]/14 bg-[#F0EDE4]/65 p-8 transition-colors duration-150 hover:bg-[#F0EDE4] ${
                  idx === 0 && selectedCategory === 'All' ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#555954]">
                    <span className="font-medium text-[#B86F50]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="mt-3 font-editorial text-2xl font-medium leading-snug text-[#292C29] lg:text-3xl text-balance">
                    {article.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#555954]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#292C29]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticleSlug(article.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#243D35] hover:text-[#B86F50] cursor-pointer"
                  >
                    <span>Read Full Briefing</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
