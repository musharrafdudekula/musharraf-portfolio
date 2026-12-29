type Website = {
  name: string;
  url: string;
  domain: string;
  text: string;
  built: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
};

const WEBSITES: Website[] = [
  {
    name: "IntoAEC",
    image: "/sites/intoaec.webp",
    imageWidth: 1353,
    imageHeight: 896,
    url: "https://intoaec.ai/",
    domain: "intoaec.ai",
    text: "I run the marketing website for IntoAEC, all-in-one software for architects, engineers and construction companies. That covers landing pages, technical SEO, analytics, a custom mega menu, and a pricing calculator that switches currency by country.",
    built: "WordPress, Elementor, Yoast SEO, Google Analytics, Microsoft Clarity",
  },
  {
    name: "MAEC",
    image: "/sites/maec.webp",
    imageWidth: 1200,
    imageHeight: 750,
    url: "https://maec.ai/",
    domain: "maec.ai",
    text: "IntoAEC's site for Mexico, in Mexican Spanish. I work on its pages, campaigns and analytics with the marketing team there.",
    built: "WordPress, Elementor",
  },
  {
    name: "Buckeye Property Cleanup",
    image: "/sites/buckeye.webp",
    imageWidth: 1200,
    imageHeight: 750,
    url: "https://buckeyepropertycleanup.com/",
    domain: "buckeyepropertycleanup.com",
    text: "A veteran-owned property services company in Ohio. I built and look after the site: page design, quote forms, service pages, and local SEO for every service they offer.",
    built: "WordPress, Elementor, Contact Form 7",
  },
  {
    name: "Lean Impeccable Technologies",
    image: "/sites/lean-impeccable.webp",
    imageWidth: 1338,
    imageHeight: 896,
    url: "https://leanimpeccable.com/",
    domain: "leanimpeccable.com",
    text: "The company's own website, which I created while working there as a software engineer.",
    built: "WordPress, Elementor",
  },
  {
    name: "StorageDefender",
    image: "/sites/storage-defender.webp",
    imageWidth: 1200,
    imageHeight: 750,
    url: "https://storage-defender.com/",
    domain: "storage-defender.com",
    text: "A US company that makes smart monitoring for self storage units. I managed their website while at Lean Impeccable Technologies.",
    built: "WordPress, Elementor",
  },
  {
    name: "ShopUSA India",
    image: "/sites/shopusa.webp",
    imageWidth: 1200,
    imageHeight: 750,
    url: "https://www.shopusa.com/in/",
    domain: "shopusa.com/in",
    text: "Ships orders from US online stores to customers in India. I worked on SEO, copy and front-end changes for the Indian site.",
    built: "Umbraco, HTML, CSS, Google Tag Manager",
  },
];

function Screenshot({ site }: { site: Website }) {
  return (
    <a href={site.url} target="_blank" rel="noreferrer" aria-hidden="true" tabIndex={-1}>
      <img
        className="website-shot"
        src={site.image}
        width={site.imageWidth}
        height={site.imageHeight}
        alt={`${site.name} live homepage`}
        loading="lazy"
      />
    </a>
  );
}

function Details({ site }: { site: Website }) {
  return (
    <div className="min-w-0 border-b border-hairline pb-8">
      <h3 className="display text-[clamp(1.75rem,3vw,3rem)]">{site.name}</h3>
      <p className="mt-6 max-w-[38rem]">{site.text}</p>
      <p className="mt-6 max-w-[38rem] text-base"><span className="font-semibold">Built with</span> {site.built}</p>
      <a className="link-u mt-6 inline-block font-semibold [overflow-wrap:anywhere]" href={site.url} target="_blank" rel="noreferrer">{site.domain}</a>
    </div>
  );
}

export function Websites() {
  const [featured, ...others] = WEBSITES;
  const gridSites = others.slice(0, 4);
  const shopusa = others[4];

  return (
    <section id="websites" className="wrap pt-28 md:pt-48" aria-labelledby="websites-title">
      <div className="grid-12 gap-y-8">
        <h2 id="websites-title" className="display col-span-12 text-[clamp(2.5rem,5.4vw,4.75rem)] lg:col-span-10">Websites I've built and looked after</h2>
        <p className="col-span-12 max-w-[38rem] lg:col-span-6">From construction software in two languages to a veteran-owned cleanup business in Ohio.</p>
      </div>
      {featured && (
        <article className="grid-12 mt-14 gap-y-8 md:mt-20">
          <div className="col-span-12 lg:col-span-8"><Screenshot site={featured} /></div>
          <div className="col-span-12 self-end lg:col-span-4 lg:pl-4"><Details site={featured} /></div>
        </article>
      )}
      <div className="website-grid mt-20 md:mt-28">
        {gridSites.map((site) => (
          <article key={site.name} className="min-w-0 self-start">
            <Screenshot site={site} />
            <div className="mt-8"><Details site={site} /></div>
          </article>
        ))}
      </div>
      {shopusa && (
        <article className="grid-12 mt-20 gap-y-8 md:mt-28">
          <div className="col-span-12 lg:col-span-7"><Screenshot site={shopusa} /></div>
          <div className="col-span-12 self-end lg:col-span-5 lg:pl-4"><Details site={shopusa} /></div>
        </article>
      )}
    </section>
  );
}
