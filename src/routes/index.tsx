import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/site/Hero";
import { Work } from "@/components/site/Work";
import { Websites } from "@/components/site/Websites";
import { CompanyWork, Contact, Experience, Skills } from "@/components/site/Sections";

const SITE_URL = "https://musharraf-dudekula.vercel.app";
const SHARE_IMAGE = `${SITE_URL}/og-image.png`;

const TITLE = "Musharraf Dudekula, product marketing engineer";
const DESCRIPTION =
  "Musharraf Dudekula is a product marketing engineer in India who markets software and builds it: websites, campaigns, automation and two Android apps.";

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Musharraf Dudekula",
  url: SITE_URL,
  jobTitle: "Product Marketing Engineer",
  email: "mailto:musharrafdudekula@gmail.com",
  worksFor: { "@type": "Organization", name: "Siara Tech Solutions" },
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsLanguage: ["English", "Telugu", "Hindi", "Tamil"],
  sameAs: [
    "https://www.linkedin.com/in/musharraf-dudekula/",
    "https://github.com/musharrafdudekula",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Musharraf Dudekula's portfolio hero, split between the marigold campaign and cobalt build" },
      { property: "og:site_name", content: "Musharraf Dudekula" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(PERSON) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main" tabIndex={-1} className="outline-hidden">
        <Work />
        <Websites />
        <CompanyWork />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
