import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "المقال غير موجود", robots: { index: false, follow: false } };

  return {
    title: `${article.title} | PROMAX`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <div className="page-shell">
      <article className="container article-detail">
        <div className="breadcrumb"><Link href="/">الرئيسية</Link><i>/</i><Link href="/articles/">المقالات</Link><i>/</i><b>{article.title}</b></div>
        <header className="article-detail-header">
          <span className="eyebrow">{article.category} · {article.readingTime} قراءة</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
        </header>
        <div className="article-content">
          {article.sections.map((section) => (
            <section className="article-content-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
        </div>
        <Link className="article-back-link" href="/articles/">كل المقالات <ArrowLeft size={17} /></Link>
      </article>
    </div>
  );
}
