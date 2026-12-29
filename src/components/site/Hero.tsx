import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const EMAIL = "musharrafdudekula@gmail.com";
const REST = 58;
const SWEEP_MS = 1400;
const STRETCH_MIN = 80;
const STRETCH_MAX = 130;
const SAMPLES = [80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130];

type Variant = "campaign" | "build";

/** Seam position (0 to 100) to the name's font-stretch, eased so the ends feel soft. */
export function stretchForSeam(seam: number): number {
  const t = Math.min(1, Math.max(0, 1 - seam / 100));
  const eased = t * t * (3 - 2 * t);
  return STRETCH_MIN + (STRETCH_MAX - STRETCH_MIN) * eased;
}

/** Linear interpolation of a width ratio measured at each SAMPLES stretch. */
export function ratioAt(table: number[], stretch: number): number {
  const first = SAMPLES[0] ?? STRETCH_MIN;
  const step = (SAMPLES[1] ?? first + 5) - first;
  const pos = Math.min(table.length - 1, Math.max(0, (stretch - first) / step));
  const lo = Math.floor(pos);
  const hi = Math.min(table.length - 1, lo + 1);
  const a = table[lo] ?? 1;
  const b = table[hi] ?? a;
  return a + (b - a) * (pos - lo);
}

function Spec({
  build,
  label,
  full,
  children,
}: {
  build: boolean;
  label: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={full ? "spec spec-full" : "spec"} data-spec>
      {children}
      {build && (
        <>
          <span className="spec-mark spec-label">
            {label} <i data-dim />
          </span>
          <span className="spec-mark spec-handle" data-c="tl" />
          <span className="spec-mark spec-handle" data-c="tr" />
          <span className="spec-mark spec-handle" data-c="bl" />
          <span className="spec-mark spec-handle" data-c="br" />
        </>
      )}
    </div>
  );
}

/**
 * The single hero layout. It is rendered twice (campaign and build) so every
 * glyph sits at the same coordinates on both sides of the seam. Anything the
 * build layer adds is absolutely positioned and never moves the layout.
 */
function HeroLayout({ variant }: { variant: Variant }) {
  const build = variant === "build";
  const tab = build ? { tabIndex: -1 } : {};
  const NavTag = build ? "div" : "nav";
  const NameTag = build ? "div" : "h1";

  return (
    <>
    <div className="hero-inner wrap">
      <div className="hero-cols wrap" aria-hidden="true">
        <div>
          {SAMPLES.concat(0).map((n) => (
            <span key={n} />
          ))}
        </div>
      </div>

      <div className="hero-nav">
        <Spec build={build} label="a.brand">
          <a className="hero-brand" href="#top" data-k="brand" {...tab}>
            Musharraf Dudekula
          </a>
        </Spec>
        <Spec build={build} label="nav">
          <NavTag className="hero-links" {...(build ? {} : { "aria-label": "Primary" })}>
            <a href="#work" data-k="nav-work" {...tab}>
              Apps
            </a>
            <a href="#websites" data-k="nav-websites" {...tab}>
              Websites
            </a>
            <a href="#experience" data-k="nav-experience" {...tab}>
              Experience
            </a>
            <a href="#contact" data-k="nav-contact" {...tab}>
              Contact
            </a>
          </NavTag>
        </Spec>
      </div>

      <div className="hero-mid">
        <div>
          <Spec build={build} label="p.lede">
            <p className="hero-lede">
              <span>I market software.</span> <span>I also build it.</span>
            </p>
          </Spec>
        </div>
        <div className="hero-side">
          <Spec build={build} label="p">
            <p>
              Product marketing engineer working on websites, campaigns, automation and two Android
              apps of my own.
            </p>
          </Spec>
          <div className="hero-actions">
            <Spec build={build} label="a.btn">
              <a className="btn hero-btn-solid" href="#work" data-k="cta-work" {...tab}>
                See the work
              </a>
            </Spec>
            <Spec build={build} label="a.btn">
              <a className="btn hero-btn-line" href={`mailto:${EMAIL}`} data-k="cta-email" {...tab}>
                Email me
              </a>
            </Spec>
          </div>
        </div>
      </div>

      <div className="hero-namebox" data-name-box>
        <div className="spec spec-full" data-spec>
          <NameTag className="hero-name">
            <span>Musharraf</span> <span>Dudekula</span>
          </NameTag>
          {build && (
            <>
              <span className="spec-mark spec-label">
                h1 <i data-name-meta>font-stretch: 80%</i>
              </span>
              <span className="spec-mark spec-handle" data-c="tl" />
              <span className="spec-mark spec-handle" data-c="tr" />
              <span className="spec-mark spec-handle" data-c="bl" />
              <span className="spec-mark spec-handle" data-c="br" />
              <span className="spec-mark dim-x">
                <b data-dim />
              </span>
              <span className="spec-mark dim-y" />
            </>
          )}
        </div>
      </div>

    </div>
      {build && (
        <p className="hero-readout">
          <em>--seam:</em> <span data-r-seam>100.0%</span>
          <br />
          <span className="hero-readout-wide">
            <em>clip-path:</em> <span data-r-clip>inset(0 0.0% 0 0)</span>
            <br />
          </span>
          <em>font-stretch:</em> <span data-r-stretch>80%</span>
        </p>
      )}
    </>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    const handle = handleRef.current;
    if (!root || !handle) return;

    const line = root.querySelector<HTMLElement>(".seam-line");
    const nameBox = root.querySelector<HTMLElement>(".hero-campaign [data-name-box]");
    const ruler = root.querySelector<HTMLElement>(".hero-ruler");
    const buildLayer = root.querySelector<HTMLElement>(".hero-build");
    if (!line || !nameBox || !ruler || !buildLayer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia("(max-width: 47.999rem)");
    const specs = Array.from(buildLayer.querySelectorAll<HTMLElement>("[data-spec]"));
    const nameMeta = buildLayer.querySelector<HTMLElement>("[data-name-meta]");
    const rSeam = buildLayer.querySelector<HTMLElement>("[data-r-seam]");
    const rClip = buildLayer.querySelector<HTMLElement>("[data-r-clip]");
    const rStretch = buildLayer.querySelector<HTMLElement>("[data-r-stretch]");

    let cur = 100;
    let target = REST;
    let vel = 0;
    let raf = 0;
    let mode: "idle" | "sweep" | "spring" = "idle";
    let sweepStart = 0;
    let dragging = false;
    let wide: number[] = [];
    let stack: number[] = [];
    let boxWidth = 0;

    /** Measure the name's width per em at each sampled font-stretch. */
    const measure = () => {
      const parts = ruler.querySelectorAll<HTMLElement>("span");
      const full = parts[0];
      const a = parts[1];
      const b = parts[2];
      if (!full || !a || !b) return;
      wide = [];
      stack = [];
      for (const s of SAMPLES) {
        ruler.style.fontStretch = `${s}%`;
        wide.push(full.getBoundingClientRect().width / 100);
        stack.push(Math.max(a.getBoundingClientRect().width, b.getBoundingClientRect().width) / 100);
      }
    };

    const layout = () => {
      boxWidth = nameBox.clientWidth;
      const table = stacked.matches ? stack : wide;
      const tightest = table[0];
      if (!tightest || !boxWidth) return;
      const maxSize = (boxWidth / tightest) * 0.998;
      const lines = stacked.matches ? 2 : 1;
      root.style.setProperty("--name-h", `${Math.ceil(maxSize * 0.86 * lines)}px`);
    };

    const apply = () => {
      const seam = Math.min(100, Math.max(0, cur));
      const stretch = stretchForSeam(seam);
      root.style.setProperty("--seam", `${seam.toFixed(3)}%`);
      root.style.setProperty("--stretch", `${stretch.toFixed(2)}%`);

      const table = stacked.matches ? stack : wide;
      if (table.length && boxWidth) {
        const size = (boxWidth / ratioAt(table, stretch)) * 0.998;
        root.style.setProperty("--name-size", `${size.toFixed(2)}px`);
      }

      // live annotations, read back from the DOM
      for (const spec of specs) {
        const dim = spec.querySelector<HTMLElement>("[data-dim]");
        const el = spec.firstElementChild;
        if (!dim || !el) continue;
        const r = el.getBoundingClientRect();
        dim.textContent = `${Math.round(r.width)} x ${Math.round(r.height)}`;
      }
      if (nameMeta) nameMeta.textContent = `font-stretch: ${Math.round(stretch)}%`;
      if (rSeam) rSeam.textContent = `${seam.toFixed(1)}%`;
      if (rClip) rClip.textContent = `inset(0 ${(100 - seam).toFixed(1)}% 0 0)`;
      if (rStretch) rStretch.textContent = `${Math.round(stretch)}%`;
    };

    const tick = (now: number) => {
      if (mode === "sweep") {
        const p = Math.min(1, (now - sweepStart) / SWEEP_MS);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        cur = 100 + (REST - 100) * eased;
        if (p >= 1) mode = "idle";
      } else if (mode === "spring") {
        const d = target - cur;
        vel = vel * 0.7 + d * 0.16;
        cur += vel;
        if (Math.abs(d) < 0.02 && Math.abs(vel) < 0.02) {
          cur = target;
          vel = 0;
          mode = "idle";
        }
      }
      apply();
      raf = mode === "idle" ? 0 : requestAnimationFrame(tick);
    };

    const moveTo = (value: number) => {
      target = Math.min(100, Math.max(0, value));
      handle.setAttribute("aria-valuenow", String(Math.round(target)));
      handle.setAttribute(
        "aria-valuetext",
        `${Math.round(target)}% campaign, ${100 - Math.round(target)}% build`,
      );
      if (reduce.matches) {
        mode = "idle";
        cur = target;
        apply();
        return;
      }
      mode = "spring";
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const fromPointer = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      moveTo(((e.clientX - r.left) / r.width) * 100);
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setHint(false);
      fromPointer(e);
      e.preventDefault();
      if (e.currentTarget === handle) handle.focus({ preventScroll: true });
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) fromPointer(e);
    };
    const onUp = () => {
      dragging = false;
    };
    const onKey = (e: KeyboardEvent) => {
      let next: number | null = null;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = target - 5;
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = target + 5;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 100;
      if (next === null) return;
      e.preventDefault();
      setHint(false);
      moveTo(next);
    };

    const grips = [handle, line];
    for (const g of grips) {
      g.addEventListener("pointerdown", onDown);
      g.addEventListener("pointermove", onMove);
      g.addEventListener("pointerup", onUp);
      g.addEventListener("pointercancel", onUp);
    }
    handle.addEventListener("keydown", onKey);

    // keep the hidden twin of a focused control looking focused
    const twin = (e: FocusEvent, on: boolean) => {
      const t = e.target as HTMLElement | null;
      const key = t?.dataset["k"];
      if (!t || !key) return;
      const show = on && t.matches(":focus-visible");
      root.querySelectorAll<HTMLElement>(`[data-k="${key}"]`).forEach((el) => {
        if (el !== t) el.classList.toggle("is-twin-focus", show);
      });
    };
    const onFocusIn = (e: FocusEvent) => twin(e, true);
    const onFocusOut = (e: FocusEvent) => twin(e, false);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);

    const refit = () => {
      layout();
      apply();
    };
    const remeasure = () => {
      measure();
      refit();
    };
    remeasure();
    const ro = new ResizeObserver(refit);
    ro.observe(nameBox);
    stacked.addEventListener("change", refit);
    let alive = true;
    void document.fonts.ready.then(() => {
      if (alive) remeasure();
    });
    document.fonts.addEventListener("loadingdone", remeasure);

    // the one automatic motion on the page
    if (reduce.matches) {
      cur = REST;
      apply();
    } else {
      mode = "sweep";
      sweepStart = performance.now() + 250;
      raf = requestAnimationFrame(tick);
    }
    handle.setAttribute("aria-valuenow", String(REST));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      stacked.removeEventListener("change", refit);
      document.fonts.removeEventListener("loadingdone", remeasure);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      handle.removeEventListener("keydown", onKey);
      for (const g of grips) {
        g.removeEventListener("pointerdown", onDown);
        g.removeEventListener("pointermove", onMove);
        g.removeEventListener("pointerup", onUp);
        g.removeEventListener("pointercancel", onUp);
      }
    };
  }, []);

  return (
    <header
      id="top"
      ref={rootRef}
      className="hero"
      style={{ "--seam": "100%", "--stretch": "80%" } as CSSProperties}
    >
      <div className="hero-layer hero-build" aria-hidden="true">
        <HeroLayout variant="build" />
      </div>
      <div className="hero-layer hero-campaign">
        <HeroLayout variant="campaign" />
      </div>

      <div className="hero-ruler" aria-hidden="true">
        <span>Musharraf Dudekula</span>
        <span>Musharraf</span>
        <span>Dudekula</span>
      </div>

      <div className="seam">
        <div className="seam-line" />
        <div
          ref={handleRef}
          className="seam-handle"
          role="slider"
          tabIndex={0}
          aria-label="Reveal the build behind the page"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={100}
        >
          <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
            <path d="M8 1 2 7l6 6M18 1l6 6-6 6" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>
        {hint && <p className="seam-hint">Drag to see how it's built</p>}
      </div>
    </header>
  );
}
