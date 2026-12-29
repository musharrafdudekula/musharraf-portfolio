import { useEffect, useRef, useState } from "react";

const EMAIL = "musharrafdudekula@gmail.com";

const h2 = "display text-[clamp(2.5rem,6.2vw,5.5rem)]";

const COMPANY_WORK = [
  {
    title: "Expo CIHAC 2026 campaign",
    text: "Eleven weeks of content for a Mexico City trade show, written in Mexican Spanish for email, LinkedIn, Instagram, Facebook, X and WhatsApp.",
  },
  {
    title: "Webinar sign-ups that run themselves",
    text: "A Make.com automation that takes each website registration and enrols the person in the right Zoom session.",
  },
  {
    title: "Help centre migration",
    text: "199 support articles moved from Freshdesk to Intercom with a custom Python script.",
  },
  {
    title: "Website speed audit",
    text: "A PageSpeed review of 116 pages, sorted by business priority so the team knew what to fix first.",
  },
];

export function CompanyWork() {
  return (
    <section className="wrap pt-28 md:pt-48" aria-labelledby="company-title">
      <div className="grid-12 gap-y-8">
        <h2 id="company-title" className={`${h2} col-span-12 max-w-[14ch] lg:col-span-8`}>
          Marketing work, with the engineering left in
        </h2>
        <p className="col-span-12 max-w-[34rem] lg:col-span-6">
          At Siara Tech Solutions I work on IntoAEC, construction management software sold in
          several countries.
        </p>
      </div>
      <ul className="mt-14 border-t border-hairline md:mt-20">
        {COMPANY_WORK.map((row) => (
          <li key={row.title} className="grid-12 gap-y-3 border-b border-hairline py-8 md:py-10">
            <h3 className="col-span-12 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.015em] md:col-span-6 lg:col-span-5">
              {row.title}
            </h3>
            <p className="col-span-12 max-w-[34rem] md:col-span-6 lg:col-start-7">{row.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const MARKETING = [
  "Technical SEO",
  "Google Ads and Meta Ads",
  "Email campaigns",
  "Google Analytics and Microsoft Clarity",
  "Freshsales CRM",
  "Content in several markets",
];
const ENGINEERING = [
  "Kotlin and Jetpack Compose",
  "HTML, CSS and JavaScript",
  "Python and SQL",
  "WordPress and Elementor",
  "Make.com automation",
  "Testing and bug reporting",
];

function SkillColumn({
  title,
  items,
  className,
}: {
  title: string;
  items: string[];
  className: string;
}) {
  return (
    <div className={`px-4 py-12 sm:px-8 md:py-20 lg:px-12 ${className}`}>
      <h3 className="display text-[clamp(1.375rem,4.4vw,3.5rem)]">{title}</h3>
      <ul className="mt-8 md:mt-12">
        {items.map((item) => (
          <li
            key={item}
            className="border-t border-current/30 py-3 text-[0.9375rem] leading-snug sm:text-lg md:py-4 md:text-xl"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <section className="pt-28 md:pt-48" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className={`${h2} max-w-[12ch]`}>
          What I bring to a team
        </h2>
      </div>
      <div className="mt-14 grid grid-cols-2 md:mt-20">
        <SkillColumn
          title="Marketing"
          items={MARKETING}
          className="border-r-2 border-paper bg-marigold text-ink"
        />
        <SkillColumn title="Engineering" items={ENGINEERING} className="bg-cobalt text-paper" />
      </div>
    </section>
  );
}

const ROLES = [
  {
    title: "Product Marketing Engineer",
    where: "Siara Tech Solutions, Jun 2025 to now",
    text: "Runs the website, ads, analytics and CRM, and builds the automations that connect them.",
  },
  {
    title: "Software Engineer",
    where: "Lean Impeccable Technologies, Jun 2024 to May 2025",
    text: "Built and supported client websites, fixed bugs and checked every release for regressions.",
  },
  {
    title: "Software Developer Trainee",
    where: "CaddyCode Solutions, Jan 2023 to Jun 2023",
    text: "Learned to ship inside a team, with clear written reports of problems and fixes.",
  },
];

const EDUCATION = [
  { title: "B.E. Computer Science", where: "S.A. Engineering College, 2019 to 2023" },
  { title: "Cybersecurity and Networking", where: "TechVisionAI, 2023" },
  { title: "Full Stack Java", where: "Silicon Software Services, 2021" },
  { title: "Arduino Robotics", where: "Ashtrix Robotics, 2021" },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-0 bg-mist py-28 md:py-44"
      aria-labelledby="experience-title"
    >
      <div className="wrap grid-12 gap-y-20">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="experience-title" className={h2}>
            Experience
          </h2>
          <ol className="mt-12 border-t border-hairline md:mt-16">
            {ROLES.map((role) => (
              <li key={role.title} className="border-b border-hairline py-8 md:py-10">
                <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.015em]">
                  {role.title}
                </h3>
                <p className="mt-3 font-semibold">{role.where}</p>
                <p className="mt-2 max-w-[34rem]">{role.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-4">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.015em]">
            Education and certificates
          </h2>
          <ul className="mt-8 border-t border-hairline text-base">
            {EDUCATION.map((item) => (
              <li key={item.title} className="border-b border-hairline py-4">
                <p className="font-semibold">{item.title}</p>
                <p>{item.where}</p>
              </li>
            ))}
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Languages</p>
              <p>English, Telugu, Hindi, Tamil</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const field = document.createElement("textarea");
      field.value = EMAIL;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 4000);
  };

  return (
    <section
      id="contact"
      className="bg-cobalt py-28 text-paper [--focus:var(--marigold)] md:py-44"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <h2
          id="contact-title"
          className="display max-w-[11ch] text-[clamp(3rem,10.5vw,10.5rem)] leading-[0.86] [font-stretch:112%]"
        >
          Need someone who can write it and ship it?
        </h2>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-6 md:mt-24">
          <a
            className="link-u font-display text-[clamp(1.125rem,5.3vw,3.5rem)] font-bold leading-tight tracking-[-0.015em] [overflow-wrap:anywhere]"
            href={`mailto:${EMAIL}`}
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            className="btn border-paper bg-transparent text-paper hover:bg-paper hover:text-cobalt"
          >
            <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
          </button>
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper/30 pt-8 font-semibold md:mt-20">
          <li>
            <a
              className="link-u"
              href="https://www.linkedin.com/in/musharraf-dudekula/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              className="link-u"
              href="https://github.com/musharrafdudekula"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
