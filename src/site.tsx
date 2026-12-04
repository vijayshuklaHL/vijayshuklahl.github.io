import React from "react";
import {
  CONFIG,
  NavBar,
  Hero,
  Stats,
  About,
  Projects,
  projects,
  Skills,
  Experience,
  Showcase,
  Testimonials,
  AwardsCerts,
  Services,
  Contact,
  Footer,
  CallToAction,
  ContactPrompt,
} from "./App";

// ---------- Routes, page content and per-page SEO ----------
export const SITE = "https://vijayshuklahl.github.io";
const OG_IMAGE = `${SITE}/images/og-cover.jpg`; // 1200x630, source in design/og-cover.html
const PROFILE_IMAGE = `${SITE}/images/profile.jpg`;

export type Route = {
  path: string; // always with a trailing slash, e.g. "/about/"
  title: string;
  description: string;
  name: string; // breadcrumb label
  body: () => React.ReactNode;
  noindex?: boolean;
  jsonLd?: () => object[];
};

const person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Vijay Shukla",
  url: `${SITE}/`,
  image: PROFILE_IMAGE,
  jobTitle: CONFIG.role,
  worksFor: { "@type": "Organization", name: CONFIG.company },
  sameAs: [CONFIG.github, CONFIG.linkedin],
  knowsAbout: [
    "DevOps",
    "DevSecOps",
    "Site Reliability Engineering",
    "AWS",
    "Kubernetes",
    "CI/CD",
    "Terraform",
    "Observability",
    "Cloud Security",
    "Self-hosted AI",
    "ERPNext",
  ],
};

const breadcrumb = (r: Pick<Route, "path" | "name">) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: r.name, item: `${SITE}${r.path}` },
  ],
});

export const routes: Route[] = [
  {
    path: "/",
    name: "Home",
    title: "Vijay Shukla — DevOps & Cloud Security Engineer",
    description:
      "Vijay Shukla, DevOps and cloud security engineer: secure, automated infrastructure on AWS, Kubernetes, CI/CD, observability, and self-hosted AI.",
    body: () => (
      <>
        <Hero />
        <Stats />
        <Projects featured={3} />
        <Services compact />
        <Testimonials />
        <CallToAction />
      </>
    ),
    jsonLd: () => [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "Vijay Shukla",
        publisher: { "@id": `${SITE}/#person` },
      },
      person,
    ],
  },
  {
    path: "/about/",
    name: "About",
    title: "About Vijay Shukla — DevOps & Cloud Security Engineer",
    description:
      "Experience, skills and certifications of Vijay Shukla: DevOps at ThinkSys (EKS, GitOps, iOS CI/CD), now leading cloud, security and AI delivery as a CEO.",
    body: () => (
      <>
        <About level={1} title="About Vijay Shukla" />
        <Experience />
        <Skills />
        <AwardsCerts />
        <CallToAction />
      </>
    ),
    jsonLd: () => [{ "@type": "ProfilePage", url: `${SITE}/about/`, mainEntity: person }],
  },
  {
    path: "/projects/",
    name: "Projects",
    title: "DevOps, Cloud & AI Case Studies | Vijay Shukla",
    description:
      "Case studies: AWS platform launch and security audit, self-hosted LLM assistant, ERPNext HRMS, EKS disaster recovery, iOS CI/CD, Vault and observability.",
    body: () => (
      <>
        <Projects level={1} title="Projects & Case Studies" />
        <Showcase />
        <CallToAction />
      </>
    ),
    jsonLd: () => [
      {
        "@type": "CollectionPage",
        url: `${SITE}/projects/`,
        name: "Projects & Case Studies",
        author: { "@id": `${SITE}/#person` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: p.link ?? `${SITE}/projects/#${p.slug}`,
            name: p.title,
          })),
        },
      },
    ],
  },
  {
    path: "/services/",
    name: "Services",
    title: "DevOps, Cloud & Security Services | Vijay Shukla",
    description:
      "Cloud and infrastructure, CI/CD automation, observability and SRE, and DevSecOps, offered hourly, on retainer, dedicated, or as fixed-scope projects.",
    body: () => (
      <>
        <Services level={1} title="DevOps, Cloud & Security Services" />
        <CallToAction />
      </>
    ),
    jsonLd: () => [
      {
        "@type": "ItemList",
        name: "Services",
        itemListElement: [
          "Cloud & Infrastructure",
          "CI/CD Automation",
          "Observability & SRE",
          "DevSecOps & Security",
        ].map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Service", name, provider: { "@id": `${SITE}/#person` } },
        })),
      },
    ],
  },
  {
    path: "/contact/",
    name: "Contact",
    title: "Contact Vijay Shukla — Hire a DevOps & Cloud Engineer",
    description:
      "Tell me about your infrastructure, AI, or security project. Reach me through the contact form, by email, or on WhatsApp.",
    body: () => <Contact level={1} />,
    jsonLd: () => [{ "@type": "ContactPage", url: `${SITE}/contact/`, about: { "@id": `${SITE}/#person` } }],
  },
];

export const notFound: Route = {
  path: "/404.html",
  name: "Not found",
  title: "Page not found | Vijay Shukla",
  description: "This page doesn’t exist. Head back to the home page or browse projects.",
  noindex: true,
  body: () => (
    <section className="py-28 bg-zinc-950">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-widest text-teal-400/80 mb-2">404</p>
        <h1 className="text-3xl md:text-5xl font-semibold text-white mb-4">Page not found</h1>
        <p className="text-zinc-400 mb-8">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/" className="rounded-2xl px-6 py-3 text-sm font-medium bg-teal-500/90 hover:bg-teal-400 text-zinc-900">Go home</a>
          <a href="/projects/" className="rounded-2xl px-6 py-3 text-sm font-medium border border-zinc-700 text-zinc-200 hover:bg-zinc-800">View projects</a>
        </div>
      </div>
    </section>
  ),
};

export function routeFor(pathname: string): Route {
  let path = pathname.replace(/index\.html$/, "");
  if (!path.endsWith("/")) path += "/";
  return routes.find((r) => r.path === path) ?? notFound;
}

export const Page = ({ route }: { route: Route }) => (
  <div className="min-h-screen bg-zinc-950 text-zinc-200">
    <NavBar current={route.path} />
    <main>{route.body()}</main>
    <Footer />
    {route.path !== "/contact/" && <ContactPrompt />}
  </div>
);

// ---------- <head> tags for a prerendered page ----------
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderHead(r: Route): string {
  const url = `${SITE}${r.path}`;
  const t = esc(r.title);
  const d = esc(r.description);
  const graph = [...(r.jsonLd?.() ?? []), ...(r.path !== "/" && !r.noindex ? [breadcrumb(r)] : [])];
  const tags = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    r.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />\n    <link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${r.path === "/about/" ? "profile" : "website"}" />`,
    `<meta property="og:site_name" content="Vijay Shukla" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Vijay Shukla, ${esc(CONFIG.role)}: AWS, Kubernetes, CI/CD, observability, DevSecOps, self-hosted AI" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];
  if (graph.length) {
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
}
