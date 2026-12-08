import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { blogArticles } from "../data/blogArticles";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CATEGORY_BUTTONS = [
  { label: "GovTech", category: "Government Technology" },
  { label: "UX & Design", category: "UX & Design" },
  { label: "Frontend & React.js", category: "Frontend & React.js" },
  { label: "Frontend & AI", category: "AI & Frontend" },
  { label: "Blockchain & Backend", category: "Blockchain & Backend" },
  { label: "Talent & Workforce", category: "Talent & Workforce Innovation" },
  { label: "Business Strategy", category: "Business & Digital Strategy" },
];

const FEATURED_TOPICS = [
  "Artificial Intelligence",
  "DevOps",
  "Cloud Native",
  "Automation",
  "Cybersecurity",
];

const SEARCH_KEYS = ["title", "excerpt", "author", "category"] as const;

function matchSearch(article: (typeof blogArticles)[0], query: string): boolean {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  return SEARCH_KEYS.some((key) => {
    const val = article[key];
    return typeof val === "string" && val.toLowerCase().includes(q);
  });
}

export default function Blog() {
  const reducedMotion = usePrefersReducedMotion();
  const [heroVisible, setHeroVisible] = useState(true);
  const [feedVisible, setFeedVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const heroRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const cardGridRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const categoryCardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const watch = (
      el: HTMLElement | null,
      onIn: () => void,
      threshold = 0.12
    ) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onIn();
        },
        { threshold, rootMargin: "0px 0px -40px 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    };

    watch(feedRef.current, () => setFeedVisible(true), 0.06);
    watch(newsletterRef.current, () => setCtaVisible(true), 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Article cards rise */
  useEffect(() => {
    const grid = cardGridRef.current;
    if (!grid || !feedVisible) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".blog-article-card")
    );
    if (!cards.length) return;

    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.set(cards, { opacity: 0, y: 40, scale: 0.97 });
    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.48,
        stagger: 0.06,
        ease: "power3.out",
      });
    }, grid);

    return () => ctx.revert();
  }, [feedVisible, visibleCount, selectedCategory, searchQuery, reducedMotion]);

  /* Featured + sidebar panels */
  useEffect(() => {
    const section = feedRef.current;
    if (!section || !feedVisible) return;

    const panels = gsap.utils.toArray<HTMLElement>(
      section.querySelectorAll(".blog-panel-rise")
    );
    if (!panels.length) return;

    if (reducedMotion) {
      gsap.set(panels, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(panels, { opacity: 0, y: 32 });
    const ctx = gsap.context(() => {
      gsap.to(panels, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, section);

    return () => ctx.revert();
  }, [feedVisible, reducedMotion]);

  const articles = blogArticles;
  const filtered = articles.filter((a) => {
    if (!matchSearch(a, searchQuery)) return false;
    if (selectedCategory && a.category !== selectedCategory) return false;
    return true;
  });

  const vadirajArticle = filtered.find((a) => a.id === 12);
  const shivaArticle = filtered.find((a) => a.id === 7);
  const bankeyArticle = filtered.find((a) => a.id === 8);
  const sushmithaArticle = filtered.find((a) => a.id === 11);
  const darshiniArticle = filtered.find((a) => a.id === 9);
  const manveethArticle = filtered.find((a) => a.id === 10);
  const prajwalArticle = filtered.find((a) => a.id === 13);

  const featuredArticle =
    vadirajArticle ??
    filtered.find((a) => a.id === 7) ??
    filtered[0] ??
    null;

  const featuredId = featuredArticle?.id;
  const orderedGrid = [
    shivaArticle,
    bankeyArticle,
    darshiniArticle,
    sushmithaArticle,
    manveethArticle,
    prajwalArticle,
  ].filter((a): a is NonNullable<typeof a> => a != null && a.id !== featuredId);

  const restArticles = filtered.filter(
    (a) =>
      a.id !== featuredId &&
      ![7, 8, 9, 10, 11, 12, 13].includes(a.id)
  );
  const gridArticles = [...orderedGrid, ...restArticles];
  const displayedArticles = gridArticles.slice(0, visibleCount);
  const hasMore = visibleCount < gridArticles.length;

  const recommendedReads = [
    articles.find((a) => a.id === 10),
    articles.find((a) => a.id === 13),
    articles.find((a) => a.id === 9),
    articles.find((a) => a.id === 8),
    articles.find((a) => a.id === 7),
  ].filter((a): a is NonNullable<typeof a> => a != null);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, gridArticles.length));
  };

  const scrollToNewsletter = () => {
    newsletterRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const scrollToBlogCards = () => {
    feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
    setVisibleCount(6);
    requestAnimationFrame(() => {
      const cardEl = categoryCardRefs.current[category];
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        scrollToBlogCards();
      }
    });
  };

  return (
    <div className="blog-page relative z-10 pb-8 md:pb-10">
      {/* Hero */}
      <section
        ref={heroRef}
        className="blog-hero relative overflow-hidden min-h-[52vh] md:min-h-[64vh] flex flex-col justify-center items-center text-center px-6 pt-24 md:pt-28"
      >
        <div className="blog-hero-shade" aria-hidden />
        <div className="blog-hero-glow blog-hero-glow-a" aria-hidden />
        <div className="blog-hero-glow blog-hero-glow-b" aria-hidden />

        <div className="relative z-10 max-w-5xl mx-auto">
          <h1
            className={`font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-tight ${
              heroVisible
                ? "blog-hero-title-visible"
                : "blog-hero-title-hidden"
            }`}
          >
            Ideas That Shape
            <br />
            <span className="hero-heading-gold">Intelligent Digital Futures</span>
          </h1>
          <p
            className={`text-base md:text-xl text-stone-300 max-w-3xl mx-auto mb-8 ${
              heroVisible
                ? "blog-hero-desc-visible"
                : "blog-hero-desc-hidden"
            }`}
          >
            Expert perspectives on AI engineering, automation, cloud
            modernization, and what is redefining enterprise technology.
          </p>
          <div
            className={`flex justify-center gap-4 flex-wrap mb-9 ${
              heroVisible
                ? "blog-hero-buttons-visible"
                : "blog-hero-buttons-hidden"
            }`}
          >
            <button
              type="button"
              onClick={scrollToBlogCards}
              className="btn-gold-border px-8 py-3.5 text-base font-bold transition-all hover:scale-105 active:scale-95"
            >
              Explore Topics
            </button>
            <button
              type="button"
              onClick={scrollToNewsletter}
              className="btn-glass px-8 py-3.5 text-base font-bold transition-all hover:scale-105 active:scale-95"
            >
              Subscribe for Insights
            </button>
          </div>

          <div
            className={`flex flex-wrap justify-center gap-2 md:gap-2.5 ${
              heroVisible
                ? "blog-categories-visible"
                : "blog-categories-hidden"
            }`}
          >
            {CATEGORY_BUTTONS.map(({ label, category }) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`blog-cat-chip ${isActive ? "is-active" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feed */}
      <section
        ref={feedRef}
        id="blog-feed"
        className="blog-feed-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="blog-feed-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Main column */}
            <div className="lg:col-span-2 space-y-6 scroll-mt-28">
              {filtered.length === 0 ? (
                <div className="blog-empty-state text-center py-12 px-6">
                  <p className="text-stone-300 text-base mb-1">
                    No insights match your filters.
                  </p>
                  <p className="text-sm text-stone-500">
                    Try a different search or clear the category filter.
                  </p>
                </div>
              ) : (
                <>
                  {featuredArticle && (
                    <Link
                      to={`/blog/article/${featuredArticle.id}`}
                      className="block"
                      ref={(el) => {
                        if (el) {
                          categoryCardRefs.current[featuredArticle.category] =
                            el;
                        }
                      }}
                    >
                      <article className="blog-featured-card blog-panel-rise group">
                        <span className="blog-card-sheen" aria-hidden />
                        <div className="blog-featured-media">
                          <img
                            src={featuredArticle.image}
                            alt={featuredArticle.title}
                            className={`blog-featured-img ${
                              featuredArticle.id === 14 ? "is-contain" : ""
                            }`}
                            loading="eager"
                          />
                          <span className="blog-media-fade" aria-hidden />
                          <span className="blog-card-tag">
                            {featuredArticle.category}
                          </span>
                        </div>
                        <div className="blog-featured-body">
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="text-[11px] text-[#d4bc94] font-semibold tracking-wide">
                              {featuredArticle.readTime}
                            </span>
                            <span className="text-[11px] text-stone-500">
                              {featuredArticle.date}
                            </span>
                          </div>
                          <h2 className="blog-card-title font-display text-2xl md:text-3xl font-semibold mb-3 line-clamp-2">
                            {featuredArticle.title}
                          </h2>
                          <p className="blog-card-excerpt text-sm md:text-[0.95rem] mb-5 line-clamp-3">
                            {featuredArticle.excerpt}
                          </p>
                          <div className="blog-card-meta">
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={
                                  featuredArticle.authorImage ??
                                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
                                }
                                alt={featuredArticle.author}
                                className="blog-author-avatar"
                                width={42}
                                height={42}
                                loading="eager"
                              />
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-white truncate">
                                  {featuredArticle.author}
                                </div>
                                {featuredArticle.authorRole && (
                                  <div className="text-[11px] text-stone-500 truncate">
                                    {featuredArticle.authorRole}
                                  </div>
                                )}
                              </div>
                            </div>
                            <span className="blog-read-link">
                              Read Article
                              <span aria-hidden>→</span>
                            </span>
                          </div>
                        </div>
                      </article>
                    </Link>
                  )}

                  <div
                    ref={cardGridRef}
                    className="grid sm:grid-cols-2 gap-5 md:gap-6"
                  >
                    {displayedArticles.map((article) => {
                      const useContainedImage = article.id === 14;
                      return (
                        <Link
                          key={article.id}
                          to={`/blog/article/${article.id}`}
                          className="block h-full"
                          ref={(el) => {
                            if (
                              el &&
                              !categoryCardRefs.current[article.category]
                            ) {
                              categoryCardRefs.current[article.category] = el;
                            }
                          }}
                        >
                          <article className="blog-article-card group">
                            <span className="blog-card-sheen" aria-hidden />
                            <div className="blog-article-media">
                              <img
                                src={article.image}
                                alt={article.title}
                                className={`blog-article-img ${
                                  useContainedImage ? "is-contain" : ""
                                }`}
                                loading="lazy"
                              />
                              <span className="blog-media-fade" aria-hidden />
                              <span className="blog-card-tag">
                                {article.category}
                              </span>
                            </div>
                            <div className="blog-article-body">
                              <div className="flex items-center justify-between gap-2 mb-2.5">
                                <span className="text-[11px] text-[#d4bc94] font-semibold tracking-wide">
                                  {article.readTime}
                                </span>
                                <span className="text-[11px] text-stone-500">
                                  {article.date}
                                </span>
                              </div>
                              <h3 className="blog-card-title font-display text-lg md:text-xl font-semibold mb-2.5 line-clamp-2">
                                {article.title}
                              </h3>
                              <p className="blog-card-excerpt text-sm mb-4 line-clamp-3">
                                {article.excerpt}
                              </p>
                              <div className="blog-card-meta">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={
                                      article.authorImage ??
                                      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
                                    }
                                    alt={article.author}
                                    className="blog-author-avatar blog-author-avatar-sm"
                                    width={36}
                                    height={36}
                                    loading="lazy"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-xs font-semibold text-white truncate">
                                      {article.author}
                                    </div>
                                    {article.authorRole && (
                                      <div className="text-[10px] text-stone-500 truncate">
                                        {article.authorRole}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <span className="blog-read-link">
                                  Read
                                  <span aria-hidden>→</span>
                                </span>
                              </div>
                            </div>
                          </article>
                        </Link>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={handleLoadMore}
                        className="blog-load-more"
                      >
                        Load More Articles
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-4 lg:sticky lg:top-28">
              <div className="blog-side-card blog-panel-rise">
                <h3 className="font-display text-base font-semibold text-white mb-3">
                  Search Insights
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(6);
                    }}
                    placeholder="Search articles..."
                    className="blog-search-input"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-500 pointer-events-none" />
                </div>
              </div>

              <div className="blog-side-card blog-panel-rise">
                <h3 className="font-display text-base font-semibold text-white mb-4">
                  Recommended Reads
                </h3>
                <div className="space-y-3">
                  {recommendedReads.map((article) => (
                    <Link
                      key={article.id}
                      to={`/blog/article/${article.id}`}
                      className="blog-reco-item group"
                    >
                      <div className="blog-reco-thumb">
                        <img
                          src={article.image}
                          alt=""
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-semibold text-white leading-snug group-hover:text-[#f0e2c4] transition-colors line-clamp-2 mb-0.5">
                          {article.title}
                        </h4>
                        <span className="text-[10px] text-[#d4bc94]">
                          {article.readTime}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="blog-side-card blog-panel-rise">
                <h3 className="font-display text-base font-semibold text-white mb-3">
                  Featured Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {FEATURED_TOPICS.map((tag, i) => (
                    <span
                      key={tag}
                      className={`blog-topic-chip ${i === 0 ? "is-active" : ""}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        ref={newsletterRef}
        className="blog-final-cta-section relative overflow-hidden py-10 md:py-14 scroll-mt-28"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`services-final-cta-card relative overflow-hidden text-center ${
              ctaVisible ? "is-visible" : ""
            }`}
          >
            <span className="services-final-cta-sheen" aria-hidden />
            <span
              className="services-final-cta-glow services-final-cta-glow-a"
              aria-hidden
            />
            <span
              className="services-final-cta-glow services-final-cta-glow-b"
              aria-hidden
            />
            <div className="relative z-10 px-6 py-10 md:px-14 md:py-14">
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-white mb-4">
                Tech Leadership
                <br />
                <span className="hero-heading-gold">Newsletter</span>
              </h2>
              <p className="text-stone-400 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
                Join readers getting weekly insights on AI, cloud, and digital
                transformation. No spam. Unsubscribe anytime.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="blog-newsletter-input"
                  required
                />
                <button
                  type="submit"
                  className="btn-luxury px-8 py-3.5 text-sm font-bold hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
