import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useRef, useState, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import ArticleDetail from './research/ArticleDetail';
import ArticleListView from './research/ArticleList';
import { Article } from './research/types';

export default function Research() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const [isDownloading, setIsDownloading] = useState(false);
  const articleRef = useRef<HTMLElement>(null);

  const articles = t('researchPage.articles', { returnObjects: true }) as Record<string, any>;
  const articleList = useMemo<Article[]>(() => {
    return Object.entries(articles).map(([key, value]) => ({
      slug: key,
      ...(value as Omit<Article, 'slug'>)
    }));
  }, [articles]);

  const handleDownloadPDF = async () => {
    if (!articleRef.current) return;
    
    setIsDownloading(true);
    try {
      const element = articleRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${slug || 'research'}-article.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  // If a slug is provided, show the article
  if (slug && articles[slug]) {
    const article = articles[slug] as Article;
    return (
      <ArticleDetail
        article={article}
        slug={slug}
        articleList={articleList}
        articleRef={articleRef}
        isDownloading={isDownloading}
        onDownloadPDF={handleDownloadPDF}
      />
    );
  }

  // List View (Research Archive)
  return <ArticleListView articleList={articleList} />;
}
