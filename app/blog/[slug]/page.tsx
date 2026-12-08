import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { guidesData } from '@/lib/guidesData';
import { CopyLinkButton } from '@/components/CopyLinkButton';
import { Mail } from 'lucide-react';

export function generateStaticParams() {
  return guidesData.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const guide = guidesData.find((g) => g.slug === resolvedParams.slug);
  if (!guide) return { title: 'Guide Not Found' };
  const url = `https://swiftbanq.com/blog/${guide.slug}`;

  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      title: `${guide.title} | SwiftBanq Credit Solutions`,
      description: guide.excerpt,
      url,
      publishedTime: guide.date,
      modifiedTime: guide.date,
      section: guide.category,
      authors: ['Ifeoluwa Ajetomobi'],
      images: [{ url: `/og/blog-${guide.slug}.jpg`, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.excerpt,
      images: [`/og/blog-${guide.slug}.jpg`],
    },
  };
}

type Block =
  | { t: 'h2' | 'h3' | 'h4'; text: string; id: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'quote'; text: string }
  | { t: 'img'; alt: string; src: string }
  | { t: 'cta'; title: string; text: string; button: string; href: string }
  | { t: 'table'; head: string[]; rows: string[][] };

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function parseContent(md: string): Block[] {
  const blocks: Block[] = [];
  let list: string[] | null = null;
  let listType: 'ul' | 'ol' = 'ul';
  let table: string[][] | null = null;
  const flush = () => {
    if (list) { blocks.push(listType === 'ol' ? { t: 'ol', items: list } : { t: 'ul', items: list }); list = null; }
    if (table) {
      const rows = table.filter((r) => !r.every((c) => /^-+$/.test(c)));
      blocks.push({ t: 'table', head: rows[0], rows: rows.slice(1) });
      table = null;
    }
  };
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (line.startsWith('|')) {
      const cells = line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      (table ??= []).push(cells);
      continue;
    }
    if (table) flush();
    const img = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
    if (img) { flush(); blocks.push({ t: 'img', alt: img[1], src: img[2] }); continue; }
    if (line.startsWith('::: cta')) {
      flush();
      const [, title, text, button, href] = line.split('|').map((x) => x.trim());
      blocks.push({ t: 'cta', title, text, button, href });
      continue;
    }
    if (line.startsWith('> ')) { flush(); blocks.push({ t: 'quote', text: line.slice(2) }); continue; }
    const num = /^\d+\.\s+(.*)$/.exec(line);
    if (num) {
      if (list && listType !== 'ol') flush();
      listType = 'ol';
      (list ??= []).push(num[1]);
      continue;
    }
    const h = /^(#{2,4})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      const t = (['h2', 'h3', 'h4'] as const)[h[1].length - 2];
      blocks.push({ t, text: h[2], id: slugify(h[2]) });
    } else if (line.startsWith('- ')) {
      if (list && listType !== 'ul') flush();
      listType = 'ul';
      (list ??= []).push(line.slice(2));
    } else {
      flush();
      blocks.push({ t: 'p', text: line });
    }
  }
  flush();
  return blocks;
}

const linkClass = 'font-bold text-brand-dark underline decoration-brand-yellow decoration-2 underline-offset-4 hover:bg-brand-yellow/40 transition-colors';

/** Renders **bold** and [text](url) links; internal links use next/link, external open in a new tab. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        if (part.startsWith('**')) return <strong key={i} className="font-bold text-brand-dark">{part.slice(2, -2)}</strong>;
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!m) return part;
        const [, label, href] = m;
        return href.startsWith('/')
          ? <Link key={i} href={href} className={linkClass}>{label}</Link>
          : href.startsWith('tel:')
          ? <a key={i} href={href} className={linkClass}>{label}</a>
          : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>;
      })}
    </>
  );
}

const plain = (t: string) => t.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** Question/answer pairs from the "Frequently asked questions" section, for FAQPage schema. */
function extractFaqs(blocks: Block[]) {
  const start = blocks.findIndex((b) => b.t === 'h2' && /^frequently asked/i.test(b.text));
  if (start < 0) return [];
  const faqs: { q: string; a: string }[] = [];
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === 'h2') break;
    if (b.t === 'h3') {
      const next = blocks[i + 1];
      if (next && next.t === 'p') faqs.push({ q: b.text, a: plain(next.text) });
    }
  }
  return faqs;
}

const SITE = 'https://swiftbanq.com';

export default async function GuidePostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const guide = guidesData.find((g) => g.slug === resolvedParams.slug);

  if (!guide) {
    notFound();
  }

  const blocks = parseContent(guide.content);
  const tocLevel = blocks.filter((b) => b.t === 'h2').length >= 2 ? 'h2' : 'h3';
  const toc = blocks.filter((b): b is Extract<Block, { id: string }> => b.t === tocLevel);
  const url = `${SITE}/blog/${guide.slug}`;
  const shareBtn = 'flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/15 transition-colors';
  const dateLabel = new Date(guide.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const related = guidesData
    .filter((g) => g.slug !== guide.slug)
    .sort((a, b) => (a.category === guide.category ? -1 : 1) - (b.category === guide.category ? -1 : 1))
    .slice(0, 3);

  const faqs = extractFaqs(blocks);
  const faqSchema = faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.excerpt,
    image: `${SITE}/og/blog-${guide.slug}.jpg`,
    datePublished: guide.date,
    dateModified: guide.date,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Ifeoluwa Ajetomobi', jobTitle: 'Product Expert' },
    publisher: { '@id': 'https://swiftbanq.com/#organization' },
  };

  return (
    <article className="w-full bg-white pb-24">
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Guides', url: '/blog' }, { name: guide.title }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {/* Hero */}
      <section className="bg-white pb-3 sm:pb-4">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-5">
          <div className="rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#07302f] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
              <Link href="/blog" className="inline-flex items-center text-base font-semibold text-white/80 hover:text-white transition-colors mb-8">
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                All articles
              </Link>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-yellow text-sm font-bold tracking-wide text-brand-dark uppercase mb-6">{guide.category}</span>
              <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-heading font-extrabold text-white tracking-tight leading-[1.06]">
                {guide.title}
              </h1>
              <p className="mt-6 text-lg sm:text-xl font-medium text-white/80">{dateLabel} · {guide.readTime}</p>
            </div>

            <div className="max-w-5xl mx-auto mt-12 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image src="/images/author-ifeoluwa.jpg" alt="Ifeoluwa Ajetomobi" width={44} height={44} className="h-11 w-11 rounded-full object-cover border border-white/30" />
                <div className="text-left">
                  <div className="font-bold text-white">Ifeoluwa Ajetomobi</div>
                  <div className="text-sm text-white/70">Product Expert at SwiftBanq</div>
                </div>
              </div>
              <div className="flex items-center gap-2" aria-label="Share this article">
                <a className={shareBtn} aria-label="Share on X" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(guide.title)}`}>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8-9.2L1.2 2h7l4.8 6.3zm-1.2 18h1.9L6.4 3.9H4.4z" /></svg>
                </a>
                <a className={shareBtn} aria-label="Share on LinkedIn" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" /></svg>
                </a>
                <a className={shareBtn} aria-label="Share by email" href={`mailto:?subject=${encodeURIComponent(guide.title)}&body=${encodeURIComponent(url)}`}>
                  <Mail className="w-4 h-4" />
                </a>
                <CopyLinkButton className={shareBtn} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cover */}
        <div className="relative h-[280px] sm:h-[420px] lg:h-[560px] w-full rounded-[2rem] overflow-hidden mt-6 sm:mt-8">
          <Image src={guide.coverImage} alt={guide.title} fill priority sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" />
        </div>

        {/* Body: contents + article */}
        <div className="mt-12 lg:mt-16 grid lg:grid-cols-[260px_minmax(0,1fr)] gap-10 lg:gap-16 max-w-6xl mx-auto">
          <aside className="hidden lg:block">
            {toc.length > 1 && (
              <nav className="sticky top-8">
                <div className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">In this story</div>
                <ol className="space-y-3 border-l border-gray-300">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="block pl-4 -ml-px border-l border-transparent text-base font-medium text-gray-600 hover:text-brand-dark hover:border-brand-dark transition-colors leading-snug">{t.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>

          <div className="min-w-0 max-w-3xl">
            <p className="text-2xl sm:text-3xl text-brand-dark font-medium leading-snug mb-10">{guide.excerpt}</p>

            {blocks.map((b, i) => {
              if (b.t === 'h2') return <h2 key={i} id={b.id} className="scroll-mt-8 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-dark mt-14 mb-5">{b.text}</h2>;
              if (b.t === 'h3') return <h3 key={i} id={b.id} className="scroll-mt-8 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-dark mt-12 mb-4">{b.text}</h3>;
              if (b.t === 'h4') return <h4 key={i} id={b.id} className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-brand-dark mt-8 mb-3">{b.text}</h4>;
              if (b.t === 'quote') return (
                <div key={i} className="mb-10 rounded-3xl border border-brand-dark bg-brand-yellow/30 p-6 sm:p-8">
                  <div className="text-xs font-bold tracking-widest uppercase text-brand-dark mb-3">Quick answer</div>
                  <p className="text-xl sm:text-2xl font-semibold text-brand-dark leading-snug"><Inline text={b.text.replace(/^Quick answer:\s*/i, '')} /></p>
                </div>
              );
              if (b.t === 'img') return (
                <figure key={i} className="my-10">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-gray-300">
                    <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-center text-base font-medium text-gray-500">{b.alt}</figcaption>
                </figure>
              );
              if (b.t === 'cta') return (
                <div key={i} className="my-10 rounded-[2rem] bg-brand-dark p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex-1">
                    <div className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">{b.title}</div>
                    <p className="mt-2 text-lg font-medium text-white/80">{b.text}</p>
                  </div>
                  <Link href={b.href} className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-brand-yellow px-8 py-4 text-lg font-bold text-brand-dark hover:bg-brand-yellow/90 transition-colors">
                    {b.button} →
                  </Link>
                </div>
              );
              if (b.t === 'table') return (
                <div key={i} className="mb-8 overflow-x-auto rounded-3xl border border-gray-300">
                  <table className="w-full text-left text-lg">
                    <thead className="bg-brand-yellow/30">
                      <tr>{b.head.map((h, j) => <th key={j} className="px-5 py-4 font-heading font-extrabold text-brand-dark">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300">
                      {b.rows.map((r, j) => (
                        <tr key={j}>{r.map((c, k) => <td key={k} className={`px-5 py-4 font-medium ${k === 0 ? 'text-brand-dark font-bold' : 'text-gray-600'}`}><Inline text={c} /></td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
              if (b.t === 'ol') return (
                <ol key={i} className="mb-8 space-y-3">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-4 rounded-3xl border border-gray-300 p-5 sm:p-6 text-xl text-gray-600 font-medium leading-snug">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-dark text-brand-yellow text-lg font-bold">{j + 1}</span>
                      <span className="pt-0.5"><Inline text={it} /></span>
                    </li>
                  ))}
                </ol>
              );
              if (b.t === 'ul') return (
                <ul key={i} className="mb-6 rounded-3xl border border-gray-300 divide-y divide-gray-300 overflow-hidden">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-4 p-5 sm:p-6 text-xl text-gray-600 font-medium leading-snug">
                      <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-brand-yellow border border-brand-dark" />
                      <span><Inline text={it} /></span>
                    </li>
                  ))}
                </ul>
              );
              return <p key={i} className="mb-6 text-xl text-gray-600 font-medium leading-relaxed"><Inline text={b.text} /></p>;
            })}

            {/* Author */}
            <div className="mt-12 pt-8 border-t border-gray-300 flex items-center gap-4">
              <Image src="/images/author-ifeoluwa.jpg" alt="Ifeoluwa Ajetomobi" width={56} height={56} className="h-14 w-14 rounded-full object-cover border border-gray-300" />
              <div>
                <div className="font-heading font-extrabold text-brand-dark text-xl">Ifeoluwa Ajetomobi</div>
                <div className="text-gray-600 font-medium">Product Expert at SwiftBanq</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="relative overflow-hidden mt-20 bg-brand-yellow rounded-[2rem] p-8 sm:p-12 text-center">
          <div className="absolute top-0 h-[800px] w-[550px] pointer-events-none select-none z-0 opacity-40" style={{ left: '-440px' }}>
            <Image src="/pattern-4.webp" alt="" aria-hidden="true" sizes="550px" fill className="object-cover object-left-top invert" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-r from-transparent to-[#FFF500]" />
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#FFF500] to-transparent" />
          </div>
          <div className="absolute top-0 h-[800px] w-[550px] pointer-events-none select-none z-0 opacity-40 scale-x-[-1]" style={{ right: '-440px' }}>
            <Image src="/pattern-4.webp" alt="" aria-hidden="true" sizes="550px" fill className="object-cover object-left-top invert" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-r from-transparent to-[#FFF500]" />
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#FFF500] to-transparent" />
          </div>
          <div className="relative z-10">

          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-brand-dark mb-4">Ready to get started?</h2>
          <p className="text-xl sm:text-2xl font-medium text-brand-dark/80 mb-8 max-w-2xl mx-auto">
            Apply today and get a decision within 24 hours, or talk to our team first. No hidden charges.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/apply" className="inline-flex items-center justify-center px-10 py-4 bg-brand-dark text-white font-bold text-lg rounded-full hover:bg-brand-dark/90 transition-colors">
              Apply for {guide.service.label}
            </Link>
            <Link href={guide.service.href} className="inline-flex items-center justify-center px-10 py-4 border-2 border-brand-dark text-brand-dark font-bold text-lg rounded-full hover:bg-brand-dark hover:text-brand-yellow transition-colors">
              See how it works
            </Link>
          </div>
          </div>
        </div>

        {/* More stories */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex items-end justify-between gap-4 mb-10">
              <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-brand-dark tracking-tight">More guides</h2>
              <Link href="/blog" className="font-bold text-brand-dark text-lg hover:underline underline-offset-4 whitespace-nowrap">View all guides →</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group block h-full">
                  <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-300 hover:border-brand-dark transition-colors duration-300 h-full flex flex-col">
                    <div className="p-8 flex flex-col flex-1">
                      <h3 className="font-heading text-2xl font-extrabold tracking-tight text-brand-dark mb-3 leading-tight group-hover:underline underline-offset-4">{r.title}</h3>
                      <p className="text-gray-600 text-lg font-medium line-clamp-2 flex-1">{r.excerpt}</p>
                      <div className="mt-6 flex items-center font-bold text-brand-dark text-lg group-hover:underline underline-offset-4">
                        Read guide
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                      </div>
                    </div>
                    <div className="relative h-60 w-full overflow-hidden">
                      <Image src={r.coverImage} alt={r.title} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brand-dark">{r.category}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
