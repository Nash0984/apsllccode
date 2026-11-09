export interface ArticleSection {
  id: string;
  title: string;
  content: string;
  pullQuote?: string;
}

export interface Article {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  heroLabel?: string;
  executiveSummary: {
    title: string;
    text: string;
  };
  sections?: ArticleSection[];
}
