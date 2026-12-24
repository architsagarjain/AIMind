import { profile } from '@/content/profile';
import { pressByPriority } from '@/content/press';
import { articleFaq, getAnswer, plain } from '@/content/articles';
import { articleImage, articleImageSrc } from '@/content/articles/images';
import { SITE_URL } from '@/lib/site';
import { positioning } from '@/content/positioning';
import { faq as servicesFaq, offers, roles } from '@/content/services';
import type { Article } from '@/types';

/**
 * Structured data (schema.org JSON-LD).
 *
 * Search engines use this to understand that the site is a person's, that the
 * articles are written by that person, and which coverage is about them. The
 * `@id`s let every page point at one Person node instead of redefining it.
 */

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absolute = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
export const articleUrl = (slug: string) => absolute(`/articles/${slug}`);

export function personSchema() {
  const press = pressByPriority();
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: profile.name,
    alternateName: `${profile.firstName} ${profile.lastName}`,
    url: SITE_URL,
    description: positioning.summary,
    disambiguatingDescription: positioning.headline,
    jobTitle: 'Head of Strategy & Growth',
    worksFor: { '@type': 'Organization', name: 'ZenCabs' },
    hasOccupation: positioning.occupations.map((name) => ({
      '@type': 'Occupation',
      name,
      occupationLocation: { '@type': 'Country', name: 'India' },
    })),
    address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
    nationality: { '@type': 'Country', name: 'India' },
    email: `mailto:${profile.links.email}`,
    seeks: roles.map((r) => ({ '@type': 'Demand', name: r.title })),
    makesOffer: offers.map((o) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: o.title, description: o.what, areaServed: { '@type': 'Country', name: 'India' } },
      url: absolute(`/work-with-me#${o.id}`),
    })),
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Symbiosis Centre for Management Studies' },
      { '@type': 'CollegeOrUniversity', name: 'Masters’ Union' },
    ],
    homeLocation: { '@type': 'Place', name: profile.hometown },
    knowsAbout: [...new Set([...profile.interests, ...positioning.knowsAbout])],
    sameAs: [profile.links.linkedin],
    ...(press.length
      ? {
          subjectOf: press.map((p) => ({
            '@type': 'NewsArticle',
            headline: p.title,
            url: p.url,
            ...(p.date ? { datePublished: p.date } : {}),
            publisher: { '@type': 'Organization', name: p.outlet },
          })),
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: profile.product,
    url: SITE_URL,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

/**
 * The article's photo, with the creator and licence Google Images reads,
 * followed by its generated share card.
 */
function articleImages(slug: string, url: string) {
  const photo = articleImage(slug);
  const card = `${url}/opengraph-image`;
  if (!photo) return card;
  return [
    {
      '@type': 'ImageObject',
      url: absolute(articleImageSrc(slug).full),
      width: photo.width,
      height: photo.height,
      caption: photo.alt,
      creditText: `${photo.credit} / ${photo.source}`,
      creator: { '@type': 'Person', name: photo.credit, ...(photo.creatorUrl ? { url: photo.creatorUrl } : {}) },
      license: photo.licenseUrl,
      acquireLicensePage: photo.sourceUrl,
    },
    card,
  ];
}

/** The outside sources an article links to, as schema.org citations. */
function citations(article: Article) {
  const text = JSON.stringify([article.blocks, article.faq ?? []]);
  const found = new Map<string, string>();
  for (const [, label, url] of text.matchAll(/\[([^[\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
    if (!url!.startsWith(SITE_URL) && !found.has(url!)) found.set(url!, label!);
  }
  return [...found].map(([url, name]) => ({ '@type': 'CreativeWork', name, url }));
}

export function articleSchema(article: Article, wordCount: number) {
  const url = articleUrl(article.slug);
  const answer = getAnswer(article.slug);
  const sources = citations(article);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    image: articleImages(article.slug, url),
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    author: { '@type': 'Person', '@id': PERSON_ID, name: profile.name, url: absolute('/about') },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    ...(answer
      ? {
          abstract: answer.answer,
          // The passage a voice assistant should read out.
          speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#short-answer'] },
        }
      : {}),
    ...(sources.length ? { citation: sources } : {}),
    articleSection: article.category,
    keywords: article.keywords.join(', '),
    wordCount,
    inLanguage: 'en',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqSchema(article: Article) {
  const answer = getAnswer(article.slug);
  // Everything here is also visible on the page, which search engines require.
  const items = [...(answer ? [{ q: answer.question, a: answer.answer }] : []), ...articleFaq(article)];
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
    })),
  };
}

/** The /about page: a profile page whose subject is the Person node. */
export function profilePageSchema() {
  return {
    '@type': 'ProfilePage',
    '@id': `${absolute('/about')}#page`,
    url: absolute('/about'),
    name: `${profile.name}: ${positioning.headline}`,
    mainEntity: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

/** FAQ for /work-with-me, answered from content/services.ts. */
export function servicesFaqSchema() {
  return {
    '@type': 'FAQPage',
    mainEntity: servicesFaq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** One `@graph` per page, so the nodes can reference each other. */
export const graph = (...nodes: (object | null)[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});
