import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { Project } from "../data/content";
import {
  buildJsonLd,
  canonicalUrlOf,
  DEFAULT_ROBOTS,
  getRouteSeo,
  normalizePath,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "../data/seo";
import type { Testimonial, Workshop } from "../lib/api";

function setMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(payload: Record<string, unknown> | null) {
  let script = document.getElementById("seo-jsonld") as HTMLScriptElement | null;
  if (!payload) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.id = "seo-jsonld";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function absUrl(pathOrUrl: string | undefined): string | undefined {
  if (!pathOrUrl) return undefined;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

/**
 * Keeps document title, canonical URL, Open Graph, Twitter cards, robots directives,
 * and Schema.org JSON-LD synchronized on every client-side route change.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const norm = normalizePath(pathname);
    const seo = getRouteSeo(norm);
    const canonical = canonicalUrlOf(seo);
    const ogImageUrl = `${SITE_URL}${seo.ogImage}`;
    const robots = seo.robots ?? DEFAULT_ROBOTS;
    const isAdmin = norm.startsWith("/admin");

    document.title = seo.title;

    setMeta('meta[name="description"]', { name: "description" }, seo.description);
    setMeta('meta[name="robots"]', { name: "robots" }, robots);
    if (seo.keywords.length > 0) {
      setMeta('meta[name="keywords"]', { name: "keywords" }, seo.keywords.join(", "));
    }
    setLink("canonical", canonical);

    // Open Graph
    setMeta('meta[property="og:type"]', { property: "og:type" }, "website");
    setMeta('meta[property="og:site_name"]', { property: "og:site_name" }, SITE_NAME);
    setMeta('meta[property="og:locale"]', { property: "og:locale" }, SITE_LOCALE);
    setMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
    setMeta('meta[property="og:description"]', { property: "og:description" }, seo.description);
    setMeta('meta[property="og:url"]', { property: "og:url" }, canonical);
    setMeta('meta[property="og:image"]', { property: "og:image" }, ogImageUrl);
    setMeta('meta[property="og:image:width"]', { property: "og:image:width" }, "1200");
    setMeta('meta[property="og:image:height"]', { property: "og:image:height" }, "630");
    setMeta('meta[property="og:image:alt"]', { property: "og:image:alt" }, seo.ogImageAlt);

    // Twitter / X
    setMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image");
    setMeta('meta[name="twitter:title"]', { name: "twitter:title" }, seo.title);
    setMeta('meta[name="twitter:description"]', { name: "twitter:description" }, seo.description);
    setMeta('meta[name="twitter:image"]', { name: "twitter:image" }, ogImageUrl);
    setMeta('meta[name="twitter:image:alt"]', { name: "twitter:image:alt" }, seo.ogImageAlt);

    if (isAdmin) {
      setJsonLd(null);
      return;
    }

    // Write static route JSON-LD immediately.
    setJsonLd(buildJsonLd(seo));

    // Enrich structured data with live API records on dynamic showcase routes.
    let alive = true;

    async function enrich() {
      try {
        if (norm === "/portfolio") {
          const res = await fetch("/api/projects");
          if (!res.ok || !alive) return;
          const projects = (await res.json()) as Project[];
          if (!Array.isArray(projects) || !projects.length || !alive) return;
          const portfolioList: Record<string, unknown> = {
            "@type": "ItemList",
            name: "TechTitude Labs Client Projects & Case Studies",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "CreativeWork",
                name: p.title,
                description: p.description || `${p.title} built by TechTitude Labs`,
                url: p.url || `${SITE_URL}/portfolio#${p.id}`,
                image: absUrl(p.images?.[0] || p.companyLogo),
                creator: { "@id": `${SITE_URL}/#organization` },
                ...(p.reviewText
                  ? {
                      review: {
                        "@type": "Review",
                        reviewBody: p.reviewText,
                        author: { "@type": "Person", name: p.customerName || p.client || "Client" },
                        reviewRating: { "@type": "Rating", ratingValue: p.reviewRating || 5, bestRating: 5 },
                      },
                    }
                  : {}),
              },
            })),
          };
          setJsonLd(buildJsonLd(seo, [portfolioList]));
        } else if (norm === "/workshops") {
          const res = await fetch("/api/workshops");
          if (!res.ok || !alive) return;
          const workshops = (await res.json()) as Workshop[];
          if (!Array.isArray(workshops) || !workshops.length || !alive) return;
          const eventNodes = workshops.slice(0, 10).map((w) => ({
            "@type": "EducationEvent",
            name: w.title,
            description: w.description,
            ...(w.startsAt ? { startDate: `${w.startsAt}+05:30` } : {}),
            eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
            location: {
              "@type": "Place",
              name: w.location || "Thihariya, Sri Lanka",
              address: { "@type": "PostalAddress", addressLocality: "Thihariya", addressCountry: "LK" },
            },
            organizer: { "@id": `${SITE_URL}/#organization` },
            ...(w.posterUrl ? { image: absUrl(w.posterUrl) } : {}),
          }));
          setJsonLd(buildJsonLd(seo, eventNodes));
        } else if (norm === "/studio") {
          const res = await fetch("/api/testimonials");
          if (!res.ok || !alive) return;
          const all = (await res.json()) as Testimonial[];
          const studioReviews = all.filter((t) => t.side === "studio" && !t.image?.includes("randomuser.me"));
          if (!studioReviews.length || !alive) return;
          const avg =
            Math.round(
              (studioReviews.reduce((s, r) => s + (r.rating ?? 5), 0) / studioReviews.length) * 10,
            ) / 10;
          const reviewNode: Record<string, unknown> = {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: avg,
              reviewCount: studioReviews.length,
              bestRating: 5,
            },
            review: studioReviews.slice(0, 8).map((r) => ({
              "@type": "Review",
              reviewBody: r.text,
              author: { "@type": "Person", name: r.name },
              reviewRating: { "@type": "Rating", ratingValue: r.rating ?? 5, bestRating: 5 },
            })),
          };
          setJsonLd(buildJsonLd(seo, [reviewNode]));
        } else if (norm === "/courses" || norm === "/academy/contact") {
          const res = await fetch("/api/faqs");
          if (!res.ok || !alive) return;
          const faqs = (await res.json()) as { title: string; content: string }[];
          if (!Array.isArray(faqs) || !faqs.length || !alive) return;
          const liveFaqSeo = {
            ...seo,
            schemaNodes: (seo.schemaNodes ?? []).filter((n) => n["@type"] !== "FAQPage"),
          };
          const faqNode: Record<string, unknown> = {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.title,
              acceptedAnswer: { "@type": "Answer", text: f.content },
            })),
          };
          setJsonLd(buildJsonLd(liveFaqSeo, [faqNode]));
        }
      } catch {
        // Static route JSON-LD is already injected as a safe fallback.
      }
    }

    void enrich();
    return () => {
      alive = false;
    };
  }, [pathname]);

  return null;
}
