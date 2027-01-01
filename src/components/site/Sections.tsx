import { useEffect, useRef, useState } from "react";

const EMAIL = "musharrafdudekula@gmail.com";

const h2 = "display text-[clamp(2.5rem,5.4vw,4.75rem)]";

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
  {
    title: "AI tools for the marketing team",
    text: "Internal tools that draft newsletters, write the weekly analytics report and prepare social posts for each country's brand and language.",
  },
  {
    title: "Webinar for Malaysia and Australia",
    text: "Led the marketing for a webinar on AI 2D takeoff, aimed at construction teams in both countries.",
  },
  {
    title: "Analytics Claude can read",
    text: "Set up a server that lets an AI assistant query Google marketing data directly, using the Model Context Protocol.",
  },
];

const RESULTS = [
  {
    figure: "952,000",
    text: "times IntoAEC appeared in Google Search results",
  },
  {
    figure: "7,200",
    text: "clicks from those results, with 5,493 of them from the nine countries we were targeting",
  },
  {
    figure: "12,838",
    text: "visits from search engines recorded in Google Analytics, and 84% of them engaged with the site",
  },
  {
    figure: "802",
    text: "clicks from Google's AI answers since tracking began in May, from about 76,200 appearances",
  },
  {
    figure: "224",
    text: "visits from AI assistants, 160 of them from ChatGPT",
  },
  {
    figure: "9.6%",
    text: "click rate in Google's AI answers for MAEC's page on AI quantification",
  },
];

const COMPARISONS = [
  {
    change: "Up 108%",
    measure: "Visits from search engines",
    dates: "1 January to 20 December",
    previous: 6172,
    current: 12838,
  },
  {
    change: "6.7 times",
    measure: "Appearances in Google Search",
    dates: "16 August to 19 December",
    previous: 49348,
    current: 329441,
  },
  {
    change: "Up 32%",
    measure: "Clicks from Google Search",
    dates: "16 August to 19 December",
    previous: 1862,
    current: 2464,
  },
  {
    change: "4.8 times",
    measure: "Clicks from Google Search in Malaysia",
    dates: "16 August to 19 December",
    previous: 81,
    current: 391,
  },
  {
    change: "Up 99%",
    measure: "New visitors sent by ChatGPT",
    dates: "1 January to 20 December",
    previous: 144,
    current: 286,
  },
];

export function CompanyWork() {
  return (
    <section className="wrap pt-28 md:pt-48" aria-labelledby="company-title">
      <div className="grid-12 gap-y-8">
        <h2 id="company-title" className={`${h2} col-span-12 lg:col-span-10`}>
          Marketing work, with the engineering left in
        </h2>
        <p className="col-span-12 max-w-[34rem] lg:col-span-6">
          At Siara Tech Solutions, the company behind <a className="link-u" href="https://intoaec.ai/" target="_blank" rel="noreferrer">IntoAEC</a>, I look after the website, campaigns and the tools that connect them.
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

      <div className="mt-24 md:mt-36" aria-labelledby="results-title">
        <div className="grid-12 gap-y-6">
          <h3
            id="results-title"
            className="display col-span-12 text-[clamp(2.25rem,4.4vw,3.75rem)] lg:col-span-10"
          >
            What it added up to in 2026
          </h3>
          <p className="col-span-12 max-w-[34rem] lg:col-span-6">
            Results for IntoAEC and MAEC from our marketing team of three.
          </p>
        </div>
        <ul className="mt-12 border-t border-hairline md:mt-16">
          {RESULTS.map((result) => (
            <li
              key={result.figure}
              className="grid-12 gap-y-4 border-b border-hairline py-10 md:py-14"
            >
              <span className="display col-span-12 text-[clamp(2.75rem,6vw,5.5rem)] tabular-nums text-ink md:col-span-5">
                {result.figure}
              </span>{" "}
              <span className="col-span-12 max-w-[34rem] md:col-span-6 md:col-start-7 md:self-center">
                {result.text}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-20 md:mt-28" aria-labelledby="comparison-title">
          <div className="grid-12 gap-y-6">
            <h4
              id="comparison-title"
              className="display col-span-12 text-[clamp(2.25rem,4.4vw,3.75rem)] lg:col-span-10"
            >
              Compared with 2025
            </h4>
            <p className="col-span-12 max-w-[34rem] lg:col-span-6">
              The same dates in each year, for IntoAEC.
            </p>
          </div>
          <ul className="mt-12 border-t border-hairline md:mt-16">
            {COMPARISONS.map((row) => {
              const maximum = Math.max(row.previous, row.current);
              const previous = row.previous.toLocaleString("en-US");
              const current = row.current.toLocaleString("en-US");

              return (
                <li key={row.measure} className="border-b border-hairline py-10 md:py-14">
                  <span className="sr-only">
                    {`${row.measure}: ${previous} in 2025, ${current} in 2026, ${row.change.toLowerCase()}`}
                  </span>
                  <div className="grid-12 gap-y-8" aria-hidden="true">
                    <div className="col-span-12 md:col-span-5">
                      <span className="display block text-[clamp(2.25rem,4.8vw,4.25rem)] tabular-nums text-ink">
                        {row.change}
                      </span>
                      <p className="mt-4 max-w-[30rem]">
                        {row.measure}, {row.dates}
                      </p>
                    </div>
                    <div className="col-span-12 space-y-4 md:col-span-6 md:col-start-7 md:self-center">
                      {[
                        { year: "2025", value: row.previous, label: previous, color: "bg-marigold" },
                        { year: "2026", value: row.current, label: current, color: "bg-cobalt" },
                      ].map((bar) => (
                        <div
                          key={bar.year}
                          className="grid grid-cols-[2.75rem_minmax(0,1fr)_5.5rem] items-center gap-x-3"
                        >
                          <span className="whitespace-nowrap">{bar.year}</span>
                          <div className="min-w-0">
                            <div
                              className={`h-5 ${bar.color}`}
                              style={{ width: `${(bar.value / maximum) * 100}%` }}
                            />
                          </div>
                          <span className="whitespace-nowrap text-right tabular-nums">{bar.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid-12">
          <p className="col-span-12 mt-6 max-w-[38rem] text-base md:col-span-6 md:col-start-7">
            Google Search Console and Google Analytics. 2026 totals run from 1 January to 20 December, rounded where Google rounds them. Search Console's 2025 data starts on 16 August, so those comparisons use the same dates in both years.
          </p>
        </div>
      </div>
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
  "Local SEO",
  "WhatsApp and webinar campaigns",
];
const ENGINEERING = [
  "Kotlin and Jetpack Compose",
  "HTML, CSS and JavaScript",
  "Python and SQL",
  "WordPress and Elementor",
  "Make.com automation",
  "Testing and bug reporting",
  "Umbraco and MSSQL",
  "AI tools and MCP servers",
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
    <div className={`skill-column py-12 md:py-20 ${className}`}>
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
        <h2 id="skills-title" className={`${h2} max-w-[83.333%]`}>
          What I bring to a team
        </h2>
      </div>
      <div className="skills-band mt-14 md:mt-20">
        <div className="wrap grid grid-cols-2">
          <SkillColumn title="Marketing" items={MARKETING} className="text-ink" />
          <SkillColumn title="Engineering" items={ENGINEERING} className="text-paper" />
        </div>
      </div>
    </section>
  );
}

const ROLES = [
  {
    title: "Product Marketing Engineer",
    company: "Siara Tech Solutions (IntoAEC)",
    dates: "Jun 2025 to now",
    url: "https://intoaec.ai/",
    domain: "intoaec.ai",
    items: [
      "Run the IntoAEC website: new pages, technical SEO, speed and tracking",
      "Part of a three-person team that brought 12,838 visits from search engines in 2026, up from 6,172 in 2025",
      "Plan and manage Google Ads and Meta Ads, plus email campaigns in MailerLite and Freshsales",
      "Build automations that connect website forms, webinars, email and Slack",
      "Create campaigns for India, Malaysia, South Africa, Mexico and the USA",
      "Report on performance with Google Analytics, Search Console and Microsoft Clarity",
    ],
  },
  {
    title: "Software Engineer",
    company: "Lean Impeccable Technologies",
    dates: "Jun 2024 to May 2025",
    url: "https://leanimpeccable.com/",
    domain: "leanimpeccable.com",
    items: [
      "Created the company's own website in WordPress and Elementor",
      "Managed the StorageDefender website, also in WordPress and Elementor",
      "Supported in-house and client websites on .NET, Umbraco, WordPress and MSSQL",
      "Traced and fixed bugs with the development team, and checked each release so nothing already working broke",
    ],
  },
  {
    title: "Software Developer Trainee",
    company: "CaddyCode Solutions",
    dates: "Jan 2023 to Jun 2023",
    items: [
      "Learned to ship inside a team with defined delivery steps",
      "Wrote clear reports of technical problems and proposed fixes",
    ],
  },
  {
    title: "Web developer, client project",
    company: "Buckeye Property Cleanup, Ohio",
    url: "https://buckeyepropertycleanup.com/",
    domain: "buckeyepropertycleanup.com",
    items: ["Built the site and wrote page titles, descriptions and copy for every service"],
  },
];

const EDUCATION = [
  { title: "B.E. Computer Science", where: "S.A. Engineering College, 2019 to 2023" },
  { title: "Cybersecurity and Networking", where: "TechVisionAI, 2023" },
  { title: "Full Stack Java", where: "Silicon Software Services, 2021" },
  { title: "Arduino Robotics", where: "Ashtrix Robotics, 2021" },
  { title: "Ethical Hacking workshops", where: "IIT Madras and IIT Hyderabad, 2019" },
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
          <ul className="mt-12 border-t border-hairline md:mt-16">
            {ROLES.map((role) => (
              <li key={role.title} className="border-b border-hairline py-8 md:py-10">
                <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.015em]">
                  {role.title}
                </h3>
                <p className="mt-3 font-semibold">
                  {role.company}
                  {role.url && <> <a className="link-u [overflow-wrap:anywhere]" href={role.url} target="_blank" rel="noreferrer">{role.domain}</a></>}
                </p>
                {role.dates && <p className="mt-1 text-base">{role.dates}</p>}
                <ul className="work-bullets mt-5 max-w-[38rem] space-y-3">
                  {role.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ul>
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
          </ul>
          <h2 className="mt-10 font-display text-2xl font-bold leading-tight tracking-[-0.015em]">Student projects</h2>
          <ul className="mt-8 border-t border-hairline text-base">
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Web phishing detection</p>
              <p>Machine learning that spots malicious websites, guided by IBM, 2022.</p>
              <a className="link-u mt-3 inline-block font-semibold" href="https://github.com/musharrafdudekula/IBM-project" target="_blank" rel="noreferrer">Read the code</a>
            </li>
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Cyberbullying detection</p>
              <p>A logistic regression model for social media text, 2023</p>
            </li>
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Chatbot</p>
              <p>A neural network trained on human conversations, 2022</p>
            </li>
          </ul>
          <ul className="mt-8 border-t border-hairline text-base">
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Languages</p>
              <p>English, Telugu, Hindi, Tamil</p>
            </li>
            <li className="border-b border-hairline py-4">
              <p className="font-semibold">Hockey</p>
              <p>Second place, national-level tournament at VIT, 2020</p>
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
          className="display max-w-[20ch] text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.86] [font-stretch:112%]"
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

        <p className="mt-8 text-paper/80">
          Musharraf Dudekula, also written Dudekula Musharraf, Musharraf D. or D. Musharraf.
        </p>
      </div>
    </section>
  );
}
