import { motion } from 'motion/react';
import { ArrowRight, FileText, ChevronRight, BookOpen } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Article } from './types';

interface ArticleListProps {
  articleList: Article[];
}

export default function ArticleListView({ articleList }: ArticleListProps) {
  const { t } = useTranslation();
  const reversedArticleList = [...articleList].reverse();

  return (
    <div className="relative min-h-screen">
      <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
        <Helmet>
          <title>Applied Policy Systems | {t('seo.pages.research.title')}</title>
          <meta name="description" content={t('seo.pages.research.description')} />
          <meta name="keywords" content={`${t('seo.pages.research.keywords')}, ${t('seo.defaultKeywords')}`} />
          <link rel="canonical" href={`${window.location.origin}/research`} />

          {/* Open Graph / Facebook */}
          <meta property="og:title" content={`Applied Policy Systems | ${t('seo.pages.research.title')}`} />
          <meta property="og:description" content={t('seo.pages.research.description')} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={`${window.location.origin}/research`} />
          <meta property="og:image" content={`${window.location.origin}/logo.svg`} />

          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={`Applied Policy Systems | ${t('seo.pages.research.title')}`} />
          <meta name="twitter:description" content={t('seo.pages.research.description')} />
          <meta name="twitter:image" content={`${window.location.origin}/logo.svg`} />
        </Helmet>

        {/* List Hero */}
        <section className="relative pt-40 pb-24 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-brand-jade)_0%,transparent_25%)] opacity-[0.03] dark:opacity-[0.05]" />
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <span className="px-3 py-1 bg-brand-jade/10 text-brand-jade text-xs font-black uppercase tracking-widest rounded-full leading-none mb-8 inline-block">
                Strategic Intelligence
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-8xl mb-8 tracking-tight font-black text-slate-900 dark:text-white leading-none">
                {t('researchPage.list.title')}
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-bold max-w-2xl leading-relaxed">
                {t('researchPage.list.subtitle')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Feature Article (First in list) */}
        <section className="py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="container-wide">
            {articleList.length > 0 && (
              <Link
                to={`/research/${articleList[articleList.length - 1].slug}`}
                className="group relative block"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[2.5rem] bg-slate-900">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-jade/40 to-teal-900/80 group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                      <div className="space-y-6">
                        <FileText size={80} className="mx-auto text-white/20 group-hover:text-white/40 transition-colors" />
                        <span className="block text-xs font-black text-white/60 uppercase tracking-[0.3em]">Latest Publication</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="flex items-center gap-4 text-xs font-black text-brand-jade uppercase tracking-widest">
                      <span>{articleList[articleList.length - 1].date}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800" />
                      <span>{articleList[articleList.length - 1].readTime}</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white group-hover:text-brand-jade transition-colors leading-[1.1]">
                      {articleList[articleList.length - 1].title}
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-bold leading-relaxed">
                      {articleList[articleList.length - 1].executiveSummary.text}
                    </p>
                    <div className="flex items-center gap-3 text-brand-jade font-black uppercase tracking-widest text-sm">
                      {t('researchPage.list.readMore')}
                      <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </section>

        {/* Remaining Articles Grid */}
        <section className="py-24 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="container-wide">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-16">Research Archive</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reversedArticleList.map((article, i) => (
                <motion.div
                  key={article.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/research/${article.slug}`}
                    className="group flex flex-col h-full p-10 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:border-brand-jade/30 hover:shadow-2xl hover:shadow-brand-jade/5 transition-all"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand-jade transition-colors">
                        <BookOpen size={24} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">
                        {article.date}
                      </span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-brand-jade transition-colors leading-tight">
                      {article.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-bold leading-relaxed mb-8 line-clamp-3">
                      {article.executiveSummary.text}
                    </p>
                    <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-jade">
                      Read Analysis <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
