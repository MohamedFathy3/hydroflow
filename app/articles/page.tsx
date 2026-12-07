import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "المقالات الفنية | PROMAX",
  description: "مقالات وأدلة إرشادية عن النيوماتيك والهيدروليك ومكوّنات خطوط الإنتاج.",
};

export default function ArticlesPage() {
  return (
    <div className="page-shell">
     
      <section className="container articles-page">
        <div className="catalog-page-heading">
          <div>
            <span className="eyebrow">محتوى فني</span>
            <h2>كل المقالات <span>({articles.length})</span></h2>
          </div>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <Link className="article-card" href={`/articles/${article.slug}/`} key={article.slug}>
              <div className="article-card-meta"><span>{article.category}</span><small>{article.readingTime} قراءة</small></div>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <span className="article-read-more">اقرأ المقال <ArrowLeft size={16} /></span>
              <ArrowUpLeft className="article-card-mark" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
