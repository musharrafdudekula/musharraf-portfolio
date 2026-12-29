import { useState } from "react";

import fluidicaHome from "@/assets/fluidica-home.webp";
import fluidicaNow from "@/assets/fluidica-now-playing.webp";
import fluidicaEq from "@/assets/fluidica-equalizer.webp";
import closetToday from "@/assets/closet-today.webp";
import closetWardrobe from "@/assets/closet-wardrobe.webp";
import closetOutfits from "@/assets/closet-outfits.webp";

type CoverId = "teal" | "ember" | "rose" | "citrus";

const COVERS: { id: CoverId; label: string }[] = [
  { id: "teal", label: "Teal cover" },
  { id: "ember", label: "Orange cover" },
  { id: "rose", label: "Red cover" },
  { id: "citrus", label: "Lime cover" },
];

/* Original flat artwork, drawn here so it ships with the page. */
function CoverArt({ id }: { id: CoverId }) {
  const common = { viewBox: "0 0 100 100", className: "block h-full w-full", "aria-hidden": true };
  if (id === "teal") {
    return (
      <svg {...common}>
        <rect width="100" height="100" fill="#0E5F59" />
        <circle cx="34" cy="66" r="52" fill="#127a72" />
        <circle cx="34" cy="66" r="36" fill="#86F0DA" />
        <circle cx="34" cy="66" r="20" fill="#0B4A46" />
        <rect x="70" y="14" width="16" height="16" fill="#F4C24F" />
      </svg>
    );
  }
  if (id === "ember") {
    return (
      <svg {...common}>
        <rect width="100" height="100" fill="#F26A1B" />
        <circle cx="50" cy="58" r="30" fill="#FFD9A0" />
        <rect y="58" width="100" height="42" fill="#B93A0B" />
        <rect y="66" width="100" height="5" fill="#F26A1B" />
        <rect y="78" width="100" height="5" fill="#F26A1B" />
        <rect y="90" width="100" height="5" fill="#F26A1B" />
      </svg>
    );
  }
  if (id === "rose") {
    return (
      <svg {...common}>
        <rect width="100" height="100" fill="#B3173F" />
        <path d="M0 100V40a60 60 0 0 1 60 60z" fill="#FFC4B8" />
        <path d="M100 0v60A60 60 0 0 1 40 0z" fill="#5E0B24" />
        <circle cx="50" cy="50" r="9" fill="#FFF0F0" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect width="100" height="100" fill="#DDEB4E" />
      <path d="M0 100 100 0v34L34 100zM66 100l34-34v34z" fill="#1A2203" />
      <circle cx="26" cy="26" r="14" fill="#F26A1B" />
    </svg>
  );
}

function Fluidica() {
  const [cover, setCover] = useState<CoverId>("teal");

  return (
    <section
      className="fluidica relative z-10"
      data-cover={cover}
      aria-labelledby="fluidica-title"
    >
      <div className="wrap grid-12 gap-y-14 pt-16 md:pt-24 lg:pt-28">
        <div className="col-span-12 lg:col-span-5 lg:pb-28">
          <h3
            id="fluidica-title"
            className="display text-[clamp(3.25rem,9vw,7rem)] [font-stretch:118%]"
          >
            Fluidica
          </h3>
          <p className="mt-8 max-w-[34rem]">
            An offline music player for Android that takes its colours from your album art. Synced
            lyrics, a 5-band equalizer, crossfade and a sleep timer, with no account to create.
          </p>
          <p className="mt-6 max-w-[34rem] text-base">
            <span className="font-semibold">Built with</span> Kotlin, Jetpack Compose, Room, Android
            MediaPlayer, AndroidX Palette, GitHub Actions
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              className="btn border-fl-accent bg-fl-accent text-fl-on-accent hover:border-fl-fg hover:bg-fl-fg hover:text-fl-bg"
              href="https://github.com/musharrafdudekula/Fluidica/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              Download the app
            </a>
            <a
              className="link-u font-semibold"
              href="https://github.com/musharrafdudekula/Fluidica"
              target="_blank"
              rel="noreferrer"
            >
              Read the code
            </a>
          </div>

          <fieldset className="fl-rule mt-14 border-t border-fl-fg/35 pt-6">
            <legend className="float-left mb-4 w-full font-semibold">Pick a cover</legend>
            <div className="clear-both flex flex-wrap gap-4">
              {COVERS.map((c) => (
                <label key={c.id} className="block">
                  <input
                    type="radio"
                    name="fluidica-cover"
                    className="sr-only"
                    value={c.id}
                    checked={cover === c.id}
                    onChange={() => setCover(c.id)}
                  />
                  <span className="cover-swatch size-16 sm:size-20">
                    <CoverArt id={c.id} />
                  </span>
                  <span className="sr-only">{c.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-6 max-w-[26rem] text-base">
              Fluidica does this with whatever you're playing.
            </p>
          </fieldset>
        </div>

        <div className="col-span-12 -mb-20 flex items-start justify-between sm:-mb-28 lg:col-span-7 lg:-mb-36 lg:self-end">
          <div className="mt-[12%] w-[31.5%] max-w-[17rem]">
            <img
              className="phone phone-fluidica"
              src={fluidicaHome}
              width={380}
              height={827}
              loading="lazy"
              decoding="async"
              alt="Fluidica home screen with playlists, an instant mix and recently played albums"
            />
          </div>
          <div className="w-[31.5%] max-w-[17rem]">
            <img
              className="phone phone-fluidica"
              src={fluidicaNow}
              width={380}
              height={827}
              loading="lazy"
              decoding="async"
              alt="Fluidica now playing screen, tinted violet to match the album cover"
            />
          </div>
          <div className="mt-[24%] w-[31.5%] max-w-[17rem]">
            <img
              className="phone phone-fluidica"
              src={fluidicaEq}
              width={380}
              height={827}
              loading="lazy"
              decoding="async"
              alt="Fluidica playback settings with crossfade, sleep timer and a 5-band equalizer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosetStylist() {
  return (
    <section
      className="grid pt-40 sm:pt-52 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pt-64"
      aria-labelledby="closet-title"
    >
      <div className="order-2 mt-24 bg-mist px-4 sm:px-8 lg:order-1 lg:mt-0 lg:px-12">
        <div className="mx-auto flex max-w-[46rem] items-start justify-between gap-[4%]">
          <div className="-mt-12 mb-16 w-[31%] max-w-[236px] lg:-mt-20">
            <img
              className="phone phone-closet"
              src={closetToday}
              width={236}
              height={502}
              loading="lazy"
              decoding="async"
              alt="Closet Stylist Today screen asking for the occasion and the weather"
            />
          </div>
          <div className="mb-6 mt-10 w-[31%] max-w-[236px] lg:mt-16">
            <img
              className="phone phone-closet"
              src={closetWardrobe}
              width={235}
              height={502}
              loading="lazy"
              decoding="async"
              alt="Closet Stylist Wardrobe screen with a grid of cut-out clothing items"
            />
          </div>
          <div className="-mb-12 mt-24 w-[31%] max-w-[236px] lg:-mb-20 lg:mt-40">
            <img
              className="phone phone-closet"
              src={closetOutfits}
              width={235}
              height={502}
              loading="lazy"
              decoding="async"
              alt="Closet Stylist Outfits screen showing a saved look called Olive Linen and Cream Chinos"
            />
          </div>
        </div>
      </div>

      <div className="order-1 px-4 sm:px-8 lg:order-2 lg:self-end lg:pb-6 lg:pl-14 lg:pr-12">
        <h3
          id="closet-title"
          className="display text-[clamp(2.75rem,6.4vw,5.25rem)] [font-stretch:86%]"
        >
          Closet Stylist
        </h3>
        <p className="mt-8 max-w-[32rem]">
          A personal AI stylist for Android that builds outfits from the clothes you already own.
          Photograph your clothes once, and it cuts out each piece, tags it, renders a clean
          mannequin image, then puts together a look for the occasion and the weather.
        </p>
        <p className="mt-5 max-w-[32rem] font-semibold">
          It runs entirely on free tiers, and no API keys live in the app.
        </p>
        <p className="mt-6 max-w-[32rem] text-base">
          <span className="font-semibold">Built with</span> Kotlin, Jetpack Compose, Firebase,
          Gemini, ML Kit, Cloudflare Workers AI
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            className="btn border-ink bg-ink text-paper hover:border-cobalt hover:bg-cobalt"
            href="https://github.com/musharrafdudekula/Closet-Stylist/releases/latest"
            target="_blank"
            rel="noreferrer"
          >
            Download the app
          </a>
          <a
            className="link-u font-semibold"
            href="https://github.com/musharrafdudekula/Closet-Stylist"
            target="_blank"
            rel="noreferrer"
          >
            Read the code
          </a>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-8" aria-labelledby="work-title">
      <div className="wrap grid-12 pb-14 pt-24 md:pb-20 md:pt-36">
        <h2
          id="work-title"
          className="display col-span-12 max-w-[13ch] text-[clamp(2.5rem,6.2vw,5.5rem)] lg:col-span-10"
        >
          Two apps I designed, built and shipped
        </h2>
      </div>
      <Fluidica />
      <ClosetStylist />
    </section>
  );
}
