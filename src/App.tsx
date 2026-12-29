import { useEffect, useMemo, useRef, useState } from "react";
import {
  Phone, MapPin, Search, X, ArrowRight, ChevronLeft, ChevronRight,
  Truck, ShieldCheck, BadgeCheck, CarFront, Sparkles, MessageCircle,
  Mail, Globe2, Crown, ArrowUpRight, Pause, Play,
  ChevronDown, Check, ArrowUp, ArrowDown,
} from "lucide-react";
import logoImg from "container:///mnt/data/src/assets/bb7fd37f53b8b490-img-u7543410423591760866-4.jpg?width=320";
import ceoImg from "container:///mnt/data/src/assets/e606acc6a6e64afd-img-u7543410423591760866-5.jpg?width=800";
import mustangImg from "container:///mnt/data/src/assets/95825e08a2926198-img-u7543410423591760866-3.jpg?width=900";
import lexusGxImg from "container:///mnt/data/src/assets/b46e42fb79c37569-img-u7543410423591760866-8.jpg?width=900";
import gle43Img from "container:///mnt/data/src/assets/f2e911e3aa2a6090-img-u7543410423591760866-2.jpg?width=900";
import glcCoupeImg from "container:///mnt/data/src/assets/986937f5d97e6228-img-u7543410423591760866-7.jpg?width=900";
import mercCoupeImg from "container:///mnt/data/src/assets/b80c2197cdf9e3d3-img-u7543410423591760866-1.jpg?width=900";
import hiluxImg from "container:///mnt/data/src/assets/57499b6764e85188-img-u7543410423591760866-9.jpg?width=900";
import wranglerImg from "container:///mnt/data/src/assets/f936f8ac9004947f-img-u7543410423591760866-6.jpg?width=900";

const CAR_IMAGES: Record<string, string> = {
  mustang: mustangImg,
  "lexus-gx": lexusGxImg,
  gle43: gle43Img,
  "glc-coupe": glcCoupeImg,
  "merc-coupe": mercCoupeImg,
  hilux: hiluxImg,
  wrangler: wranglerImg,
};

const CALL = "+234 708 040 1188";
const WHATSAPP = "+234 814 745 3509";
const wa = (text: string) => `https://wa.me/2348147453509?text=${encodeURIComponent(text)}`;

type Category = "Brand New" | "Foreign Used" | "Bespoke Custom Orders";
type Car = {
  id: string; name: string; category: Category; colour: string;
  note: string; badge: string; price: string;
};

// The final Jeff Worldwide price is confirmed on WhatsApp inquiry.
const CARS: Car[] = [
  { id: "mustang", name: "Ford Mustang", category: "Foreign Used", colour: "Race red", note: "Red fastback on the blue carpet — the one that stops traffic.", badge: "Full Options", price: "₦21M" },
  { id: "lexus-gx", name: "Lexus GX", category: "Foreign Used", colour: "Graphite grey", note: "Grey, blacked-out wheels, full-size presence for Lagos roads.", badge: "Lagos Cleared", price: "₦29.6M" },
  { id: "gle43", name: "Mercedes-Benz GLE 43", category: "Foreign Used", colour: "Polar white", note: "White AMG-line SUV on the carpet at the showroom.", badge: "Full Options", price: "₦77M" },
  { id: "glc-coupe", name: "Mercedes-Benz GLC Coupe", category: "Foreign Used", colour: "Obsidian black", note: "Black coupe-SUV silhouette with quad exhausts.", badge: "Lagos Cleared", price: "₦51.7M" },
  { id: "merc-coupe", name: "Mercedes-Benz Coupe", category: "Foreign Used", colour: "Obsidian black", note: "Black four-door coupe under the Jeff Worldwide sign.", badge: "Full Options", price: "₦18.9M" },
  { id: "hilux", name: "Toyota Hilux", category: "Brand New", colour: "Glacier white", note: "White double-cab pickup, ready for work and weekend alike.", badge: "Zero Mileage", price: "₦41M" },
  { id: "wrangler", name: "Jeep Wrangler", category: "Bespoke Custom Orders", colour: "Army green", note: "Green lifted Wrangler — celebrated the Jeff Worldwide way.", badge: "Full Options", price: "₦36M" },
];

const FILTERS = ["All Fleet", "Brand New", "Foreign Used", "Bespoke Custom Orders"] as const;

type SortKey = "featured" | "low" | "high";
const SORT_OPTIONS: { key: SortKey; label: string; sub: string; icon: typeof Sparkles }[] = [
  { key: "featured", label: "Featured", sub: "Blue carpet order", icon: Sparkles },
  { key: "low", label: "Price: Low to High", sub: "Lowest price first", icon: ArrowUp },
  { key: "high", label: "Price: High to Low", sub: "Highest price first", icon: ArrowDown },
];

const REVIEWS = [
  ["Bella Shmurda", "You dey always deliver."],
  ["Jojooflele", "I love my car."],
  ["Larry Lanes", "I trusted you."],
  ["Paper Chase", "This whip is making me stay cheesed up."],
];

const SHELL = "mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10";

function Logo({ size = "h-11 w-11" }: { size?: string }) {
  return (
    <img src={logoImg} alt="" className={`${size} shrink-0 rounded-full bg-black object-cover ring-2 ring-[var(--blue)]`} />
  );
}

function CarPhoto({ car }: { car: Car }) {
  return (
    <span className="relative block aspect-[4/3] overflow-hidden bg-black">
      <img src={CAR_IMAGES[car.id]} alt={`${car.name} in ${car.colour.toLowerCase()} on the blue carpet at Jeff Worldwide, Lekki`} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover object-[50%_68%] transition duration-500 group-hover:scale-[1.03]" />
    </span>
  );
}

function AnnouncementBar() {
  const phrases = ["Stay Active", "Stay Cheesed Up", "Zero Gbezome", "Nationwide Delivery"];
  // One half of the track: the four phrases repeated enough to span any
  // screen. Two identical halves loop seamlessly while moving right.
  const half = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[0, 1, 2].map((rep) => (
        <span key={rep} className="flex items-center">
          {phrases.map((phrase) => (
            <span key={phrase} className="flex items-center whitespace-nowrap">
              <span className="px-4 sm:px-5">{phrase}</span>
              <span aria-hidden>•</span>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
  return (
    <div className="no-scrollbar touch-pan-y overflow-x-auto bg-[var(--blue)] py-2.5 text-white">
      <p className="sr-only">Stay Active • Stay Cheesed Up • Zero Gbezome • Nationwide Delivery</p>
      <div aria-hidden className="animate-marquee-right font-display flex w-max text-[13px] uppercase tracking-wide sm:text-base">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Fleet");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const sortRef = useRef<HTMLDivElement>(null);
  const sortButtonRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<Car | null>(null);
  const [slide, setSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  // Hover pause is separate, so moving the mouse away never undoes a
  // pause the visitor pressed themselves.
  const [heroHover, setHeroHover] = useState(false);
  const heroStill = heroPaused || heroHover;
  const touchX = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const wasSelectedRef = useRef(false);

  // Pause the slideshow while the hero is scrolled off-screen, so it
  // never advances unseen or burns battery below the fold.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (selected || heroStill || !heroVisible) return;
    const t = setInterval(() => {
      if (!document.hidden) setSlide((s) => (s + 1) % CARS.length);
    }, 5000);
    return () => clearInterval(t);
    // `slide` is a dependency so a manual arrow/dot tap restarts the
    // 5s clock instead of the old timer firing a split-second later.
  }, [selected, heroStill, heroVisible, slide]);

  // While a car popup is open, lock the page behind it on every device
  // and hand focus back to the button that opened it when it closes.
  useEffect(() => {
    const open = Boolean(selected);
    if (open && !wasSelectedRef.current) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
    }
    if (!open && wasSelectedRef.current) {
      document.body.style.overflow = "";
      returnFocusRef.current?.focus?.();
      returnFocusRef.current = null;
    }
    wasSelectedRef.current = open;
  }, [selected]);

  useEffect(() => () => { document.body.style.overflow = ""; }, []);

  useEffect(() => {
    if (!sortOpen) return;
    const onDown = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSortOpen(false); sortButtonRef.current?.focus(); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [sortOpen]);

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      const i = CARS.findIndex((c) => c.id === selected.id);
      if (e.key === "ArrowRight") setSelected(CARS[(i + 1) % CARS.length]);
      if (e.key === "ArrowLeft") setSelected(CARS[(i - 1 + CARS.length) % CARS.length]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const cars = useMemo(() => {
    const price = (c: Car) => parseFloat(c.price.replace(/[^\d.]/g, ""));
    const q = query.trim().toLowerCase();
    const list = CARS.filter((c) =>
      (filter === "All Fleet" || c.category === filter) &&
      `${c.name} ${c.colour} ${c.category} ${c.badge}`.toLowerCase().includes(q));
    if (sort === "low") return [...list].sort((a, b) => price(a) - price(b));
    if (sort === "high") return [...list].sort((a, b) => price(b) - price(a));
    return list;
  }, [filter, query, sort]);
  const hero = CARS[slide];
  const selIdx = selected ? CARS.findIndex((c) => c.id === selected.id) : -1;
  const countFor = (f: (typeof FILTERS)[number]) =>
    f === "All Fleet" ? CARS.length : CARS.filter((c) => c.category === f).length;

  return (
    <div data-safe-area-inset-root className="min-h-dvh overflow-x-clip bg-[var(--paper)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      <a href="#showroom" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--blue)] focus:px-5 focus:py-3 focus:font-extrabold focus:text-white">
        Skip to inventory
      </a>
      <AnnouncementBar />

      {/* Navigation — one calm row on desktop, logo + action then a
          single scrollable nav row on phones. Nothing wraps mid-word. */}
      <header data-safe-area-sticky-top className="relative top-auto z-40 border-b border-white/10 bg-black/95 text-white backdrop-blur-xl lg:sticky lg:top-[var(--safe-area-inset-top)]">
        <div className={`${SHELL} flex flex-wrap items-center gap-x-4`}>
          <a href="#home" className="flex min-w-0 items-center gap-3 py-3 sm:gap-4 sm:py-3.5">
            <Logo size="h-14 w-14 sm:h-[4.25rem] sm:w-[4.25rem] lg:h-16 lg:w-16 xl:h-[4.25rem] xl:w-[4.25rem]" />
            <span className="font-display whitespace-nowrap text-[clamp(1.35rem,8.2vw,2.9rem)] uppercase leading-none lg:text-[2.05rem] xl:text-[2.9rem]">
              <span className="text-[var(--blue-bright)]">Jeff</span> Worldwide
              <span className="mt-2 hidden font-sans text-[11px] font-extrabold uppercase tracking-[0.28em] text-white/55 sm:block lg:hidden xl:block">
                Nigeria&apos;s Number One Luxury Car Lot
              </span>
            </span>
          </a>
          <nav className="no-scrollbar order-3 -mx-6 flex w-[calc(100%+3rem)] gap-0.5 overflow-x-auto overscroll-x-contain whitespace-nowrap border-t border-white/10 px-5 py-2 text-xs font-bold sm:-mx-8 sm:w-[calc(100%+4rem)] sm:px-8 sm:text-[13px] lg:order-2 lg:mx-0 lg:ml-auto lg:w-auto lg:border-t-0 lg:px-0 lg:py-0 xl:text-sm" aria-label="Main">
            {[["Home", "#home"], ["About", "#about"], ["Showroom", "#showroom"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-3 py-2 uppercase tracking-wide text-white/65 transition hover:bg-[var(--blue)] hover:text-white sm:px-3.5 sm:py-2.5">{label}</a>
            ))}
          </nav>
          <a href={wa("Hello Jeff Worldwide, I want to get active. Please send me details on available cars.")}
            target="_blank" rel="noopener"
            className="order-2 ml-auto hidden min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-5 py-2.5 text-sm font-extrabold uppercase text-white shadow-[0_8px_28px_rgba(0,87,231,.5)] transition hover:bg-white hover:text-black sm:flex lg:order-3 lg:ml-0">
            <MessageCircle size={16} className="shrink-0" />
            <span className="xl:hidden">Inquire</span>
            <span className="hidden xl:inline">Get Active / Inquire</span>
          </a>
        </div>
      </header>

      <main id="home">
        {/* Home — slideshow hero */}
        <section ref={heroRef} className="relative touch-pan-y overflow-hidden bg-black text-white"
          onMouseEnter={() => setHeroHover(true)} onMouseLeave={() => setHeroHover(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (dx < -48) setSlide((slide + 1) % CARS.length);
            if (dx > 48) setSlide((slide - 1 + CARS.length) % CARS.length);
          }}>
          <div aria-hidden className="absolute inset-0">
            {CARS.map((c, i) => (
              <img key={c.id} src={CAR_IMAGES[c.id]} alt="" draggable={false}
                loading={i === 0 ? "eager" : "lazy"} decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-[50%_72%] transition-opacity duration-1000 sm:object-[50%_74%] lg:object-[50%_70%] ${i === slide ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/45 sm:via-black/75 sm:to-black/15" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
          <div className={`${SHELL} hero-height relative flex flex-col justify-center py-16 sm:py-24`}>
            <div className="flex flex-col items-start gap-1">
            <a href="https://www.google.com/maps/dir/?api=1&destination=6.429909%2C3.461301"
              target="_blank" rel="noopener"
              aria-label="Get directions to Jeff Worldwide Showroom, 116 T. F. Kuboye Rd, Lekki Phase I, Lagos"
              className="animate-rise inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] backdrop-blur transition hover:border-[var(--blue-bright)] hover:bg-[var(--blue)] sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
              <span className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[var(--blue-bright)]" />
              <MapPin size={13} className="shrink-0 text-[var(--blue-bright)]" />
              <span>Lekki, Lagos · Nationwide Delivery</span>
              <ArrowUpRight size={14} className="shrink-0 text-[var(--blue-bright)]" />
            </a>
            </div>
            <h1 className="animate-rise-1 font-display mt-9 uppercase leading-[0.95] sm:mt-8 sm:leading-[0.9]">
              <span className="block text-[clamp(1.55rem,10.5vw,7rem)]">Stay Cheesed Up.</span>
              <span className="text-outline-blue block text-[clamp(1.55rem,10.5vw,7rem)]">Stay Active.</span>
            </h1>
            <p className="animate-rise-2 mt-6 max-w-xl text-[15px] font-medium leading-[1.75] text-white/80 sm:mt-7 sm:text-lg sm:leading-relaxed">
              Nigeria&apos;s destination for brand-new and certified Grade-A luxury automobiles.
              Built on trust, driven by excellence.
            </p>
            <div className="animate-rise-2 mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
              <a href="#showroom" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-8 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black sm:py-4">
                Browse Available Fleet <ArrowRight size={18} />
              </a>
              <a href={wa("Hello The General, I want to chat about a car at Jeff Worldwide.")}
                target="_blank" rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/50 bg-black/40 px-8 py-3 text-sm font-extrabold uppercase tracking-wide backdrop-blur transition hover:border-[var(--blue-bright)] hover:text-[var(--blue-bright)] sm:py-[14px]">
                <MessageCircle size={18} /> Chat with The General
              </a>
            </div>

            {/* Slideshow bar. The name gets the full width and wraps if
                it must; the price sits in its own non-shrinking spot on
                the right, so it can never be truncated or pushed off
                the edge — on any screen, for any car. */}
            <div className="mt-11 rounded-3xl border border-white/15 bg-black/45 px-5 pb-3 pt-4 backdrop-blur sm:mt-14 sm:pb-2.5">
              <button onClick={() => setSelected(hero)} className="block w-full py-0.5 text-left" aria-label={`View ${hero.name} details`}>
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display block min-h-[2.1em] min-w-0 text-[clamp(0.95rem,4.8vw,1.35rem)] uppercase leading-[1.05] [overflow-wrap:anywhere] min-[340px]:min-h-[1.05em]">
                    {hero.name}
                  </span>
                  <span className="font-display shrink-0 whitespace-nowrap text-[clamp(1.05rem,5.2vw,1.5rem)] uppercase leading-[1.05] text-[var(--blue-bright)]">
                    {hero.price}
                  </span>
                </span>
                <span className="mt-1 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/55 sm:text-[11px] sm:tracking-[0.18em]">
                  {hero.badge} · {hero.colour}
                </span>
              </button>
              <div className="mt-1 flex items-center gap-2 sm:gap-3">
                <div className="flex shrink-0 gap-2">
                  <button aria-label="Previous car" onClick={() => setSlide((slide - 1 + CARS.length) % CARS.length)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition hover:bg-[var(--blue)] sm:h-12 sm:w-12"><ChevronLeft size={20} /></button>
                  <button aria-label="Next car" onClick={() => setSlide((slide + 1) % CARS.length)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition hover:bg-[var(--blue)] sm:h-12 sm:w-12"><ChevronRight size={20} /></button>
                </div>
                <div className="flex min-w-0 flex-1 gap-1 sm:gap-1.5" aria-label="Slideshow progress">
                  {CARS.map((c, i) => (
                    <button key={c.id} aria-label={`Show ${c.name}`} aria-current={i === slide || undefined} onClick={() => setSlide(i)}
                      className="flex h-11 min-w-0 flex-1 items-center sm:h-12">
                      <span className="relative block h-1 w-full overflow-hidden rounded-full bg-white/25">
                        {i < slide && <span className="block h-full w-full bg-white/70" />}
                        {i === slide && (
                          <span key={slide} className="animate-slide-progress block h-full bg-[var(--blue-bright)]"
                            style={{ animationPlayState: heroStill || selected || !heroVisible ? "paused" : "running" }} />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <button aria-label={heroPaused ? "Play slideshow" : "Pause slideshow"} aria-pressed={heroPaused}
                  onClick={() => setHeroPaused(!heroPaused)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition hover:bg-[var(--blue)] sm:h-12 sm:w-12">
                  {heroPaused ? <Play size={18} /> : <Pause size={18} />}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Trust badges / Real Talk Metrics */}
        <section className="bg-[var(--blue)] text-white">
          <dl className={`${SHELL} grid grid-cols-3 divide-x divide-white/20`}>
            {[
              [Crown, "7+ Years", "Dominating the game"],
              [BadgeCheck, "500+", "Luxury cars delivered"],
              [Truck, "Nationwide", "Delivery, anywhere in Nigeria"],
            ].map(([Icon, v, l]) => {
              const I = Icon as typeof Crown;
              return (
                <div key={l as string} className="flex min-w-0 flex-col items-start gap-3 px-3 py-8 first:pl-0 last:pr-0 sm:flex-row sm:items-center sm:justify-center sm:gap-5 sm:px-4 sm:py-10">
                  <I size={24} className="shrink-0 sm:h-8 sm:w-8" />
                  <div className="min-w-0 max-w-full">
                    <dt className="sr-only">{l as string}</dt>
                    <dd className="font-display text-[clamp(0.8rem,4.2vw,2.6rem)] uppercase leading-none">{v as string}</dd>
                    <dd className="mt-2 text-[10px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-white/75 sm:text-[11px] sm:tracking-[0.16em]">{l as string}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Current Inventory */}
        <section id="showroom" className={`${SHELL} py-16 sm:py-20 lg:py-28`}>
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <h2 className="font-display text-[clamp(2.15rem,6vw,4.6rem)] uppercase leading-[0.92]">
              Current <span className="text-outline">Inventory</span>
            </h2>
            <div className="w-full max-w-xl lg:max-w-md">
              <p className="text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
                On the blue carpet right now. Your final Jeff Worldwide price is confirmed on WhatsApp inquiry.
              </p>
              <label className="mt-7 flex min-h-12 items-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-6 py-3.5 focus-within:border-[var(--blue)] sm:mt-6">
                <Search size={17} className="shrink-0 text-[var(--muted)]" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Mercedes, Lexus…"
                  type="text" enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
                  onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
                  aria-label="Search cars" className="w-full min-w-0 bg-transparent text-base font-semibold outline-none placeholder:text-[var(--muted)] sm:text-sm" />
                {query && <button onClick={() => setQuery("")} aria-label="Clear search" className="-mr-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--paper)] hover:text-black"><X size={16} /></button>}
              </label>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto overscroll-x-contain whitespace-nowrap px-6 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0" aria-label="Inventory categories">
            {FILTERS.map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={`min-h-11 shrink-0 rounded-full px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-wide transition sm:min-h-12 sm:px-6 sm:py-3 sm:text-sm ${
                  filter === f ? "bg-[var(--blue)] text-white" : "border border-[var(--line)] bg-white text-[var(--muted)] hover:border-black hover:text-black"}`}>
                {f} <span className={filter === f ? "text-white/70" : "text-[var(--muted)]/70"}>({countFor(f)})</span>
              </button>
            ))}
          </div>
          <div ref={sortRef} className="relative z-30 w-full shrink-0 sm:w-72 lg:w-auto">
            <button ref={sortButtonRef} type="button" onClick={() => setSortOpen(!sortOpen)}
              aria-haspopup="listbox" aria-expanded={sortOpen} aria-label="Sort cars"
              className={`group flex min-h-12 w-full items-center gap-4 rounded-full py-2 pl-6 pr-2 text-left text-white shadow-[0_14px_36px_rgba(6,9,15,.28)] transition lg:min-w-[14rem] ${
                sortOpen ? "bg-[var(--blue)] shadow-[0_14px_36px_rgba(0,87,231,.45)]" : "bg-black hover:bg-[var(--ink2)]"}`}>
              <span className="min-w-0 leading-none">
                <span className={`block text-[9px] font-extrabold uppercase tracking-[0.24em] ${sortOpen ? "text-white/70" : "text-[var(--blue-bright)]"}`}>Sort by</span>
                <span className="mt-1.5 block truncate text-[13px] font-extrabold uppercase tracking-wide">
                  {SORT_OPTIONS.find((o) => o.key === sort)?.label}
                </span>
              </span>
              <span className={`ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                sortOpen ? "bg-white text-[var(--blue)]" : "bg-[var(--blue)] text-white group-hover:bg-[var(--blue-bright)]"}`}>
                <ChevronDown size={18} className={`transition duration-300 ${sortOpen ? "rotate-180" : ""}`} />
              </span>
            </button>
            {sortOpen && (
              <div role="listbox" aria-label="Sort cars"
                className="animate-dropdown absolute inset-x-0 top-[calc(100%+0.6rem)] max-h-[min(24rem,70svh)] overflow-y-auto overscroll-contain rounded-[1.4rem] border border-black/10 bg-white p-1.5 shadow-[0_28px_64px_rgba(6,9,15,.3)] sm:left-auto sm:w-72">
                {SORT_OPTIONS.map((opt) => {
                  const I = opt.icon;
                  const active = sort === opt.key;
                  return (
                    <button key={opt.key} type="button" role="option" aria-selected={active}
                      onClick={() => { setSort(opt.key); setSortOpen(false); sortButtonRef.current?.focus(); }}
                      className={`flex w-full items-center gap-3.5 rounded-[1.05rem] px-3.5 py-3 text-left transition ${
                        active ? "bg-[var(--blue)] text-white" : "text-[var(--ink)] hover:bg-[var(--paper)]"}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        active ? "bg-white/20 text-white" : "bg-[var(--paper)] text-[var(--blue)]"}`}>
                        <I size={17} />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block truncate text-sm font-extrabold">{opt.label}</span>
                        <span className={`mt-0.5 block text-xs font-semibold ${active ? "text-white/75" : "text-[var(--muted)]"}`}>{opt.sub}</span>
                      </span>
                      {active && <Check size={18} className="shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          </div>

          <p className="sr-only" role="status">
            {cars.length === 0 ? "No cars match your search." : `Showing ${cars.length} ${cars.length === 1 ? "car" : "cars"}.`}
          </p>
          {cars.length === 0 ? (
            <div className="mt-12 rounded-[2rem] border border-dashed border-[var(--line)] bg-white px-6 py-20 text-center">
              <CarFront className="mx-auto text-[var(--blue)]" size={40} />
              <p className="mx-auto mt-5 max-w-md font-bold leading-relaxed">No car matches that search yet — but The General can source it.</p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                <button onClick={() => { setQuery(""); setFilter("All Fleet"); }} className="min-h-12 rounded-full bg-[var(--blue)] px-7 py-3 text-sm font-extrabold text-white">Show all fleet</button>
                <a href={wa(`Hello The General, I am looking for: ${query || "a specific car"}. Can you source it?`)} target="_blank" rel="noopener"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-black px-7 py-3 text-sm font-extrabold"><MessageCircle size={16} /> Ask on WhatsApp</a>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-7 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
              {cars.map((car) => (
                <article key={car.id} className="group flex flex-col overflow-hidden rounded-[1.8rem] bg-black text-white shadow-[0_20px_50px_rgba(6,9,15,.18)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(0,87,231,.35)]">
                  <button onClick={() => setSelected(car)} aria-label={`View ${car.name}`} className="relative block w-full text-left">
                    <CarPhoto car={car} />
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--blue)] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider">{car.badge}</span>
                  </button>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-7 sm:pb-7">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/50">{car.category} · {car.colour}</p>
                    <h3 className="font-display mt-2.5 text-[clamp(1.55rem,2.6vw,2rem)] uppercase leading-[1.02] [overflow-wrap:anywhere]">{car.name}</h3>
                    <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display whitespace-nowrap text-[1.7rem] uppercase leading-none text-[var(--blue-bright)]">{car.price}</span>
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/60">{car.note}</p>
                    <div className="mt-auto flex gap-3 pt-7 sm:pt-6">
                      <a href={wa(`Hello Jeff Worldwide, I am inquiring about the ${car.colour} ${car.name} (${car.badge}, ${car.price}). Is it still available?`)}
                        target="_blank" rel="noopener"
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-4 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-white hover:text-black">
                        <MessageCircle size={16} /> Inquire
                      </a>
                      <button onClick={() => setSelected(car)}
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide transition hover:border-[var(--blue-bright)] hover:text-[var(--blue-bright)]">
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              {/* Bespoke sourcing card closes the grid */}
              <article className="flex flex-col justify-between overflow-hidden rounded-[1.8rem] bg-[var(--blue)] p-7 text-white shadow-[0_20px_50px_rgba(0,87,231,.35)] sm:p-9">
                <div>
                  <Globe2 size={32} />
                  <p className="font-display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] uppercase leading-[0.95] sm:mt-6">Worldwide Sourcing</p>
                  <p className="mt-3 leading-relaxed text-white/85 sm:mt-4">
                    G-Wagon, Range Rover, Lamborghini, Land Cruiser 300, Rolls-Royce — if it exists, The General can land it.
                  </p>
                </div>
                <a href={wa("Hello The General, I want a bespoke custom order. Here is the car I want: ")} target="_blank" rel="noopener"
                  className="mt-10 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:-translate-y-0.5">
                  <MessageCircle size={16} /> Place a custom order
                </a>
              </article>
            </div>
          )}

        </section>

        {/* How to get active */}
        <section className="border-y border-[var(--line)] bg-white">
          <div className={`${SHELL} py-16`}>
            <h2 className="font-display text-[clamp(1.9rem,5vw,3.4rem)] uppercase leading-[0.92]">
              How to <span className="text-[var(--blue)]">Get Active</span>
            </h2>
            <ol className="mt-11 grid gap-11 sm:mt-12 md:grid-cols-3 md:gap-10">
              {[
                [MessageCircle, "Inquire", "Pick a car from the fleet — or tell The General the one you want sourced worldwide.",
                  wa("Hello Jeff Worldwide, I want to get active. Please send me details on available cars."), "Start on WhatsApp"],
                [MapPin, "Inspect in Lekki", "See it on the blue carpet at 116 T. F. Kuboye Rd, Lekki Phase I, Lagos.",
                  "https://www.google.com/maps/dir/?api=1&destination=6.429909%2C3.461301", "Get directions"],
                [Truck, "We deliver", "500+ luxury cars delivered, with delivery anywhere in Nigeria.",
                  "tel:+2347080401188", "Call The General"],
              ].map(([Icon, title, text, href, cta], i) => {
                const I = Icon as typeof MessageCircle;
                return (
                  <li key={title as string} className="relative">
                    <span aria-hidden className="font-display text-outline pointer-events-none absolute -top-4 right-0 text-6xl opacity-25">{i + 1}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--blue)] text-white"><I size={21} /></span>
                    <p className="font-display mt-5 text-2xl uppercase">{title as string}</p>
                    <p className="mt-2 max-w-sm leading-relaxed text-[var(--muted)]">{text as string}</p>
                    <a href={href as string} {...((href as string).startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 py-2 font-extrabold text-[var(--blue)] hover:text-black">
                      {cta as string} <ArrowUpRight size={16} />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* About — the CEO */}
        <section id="about" className="bg-black text-white">
          <div className={`${SHELL} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28`}>
            <figure className="relative mx-auto w-full max-w-[330px] sm:max-w-md lg:mx-0">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-black ring-2 ring-[var(--blue)] sm:aspect-[4/5]">
                <img src={ceoImg} alt="Jeffrey Okereafor, Chief Executive of Jeff Worldwide" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/55 to-transparent" />
                <figcaption className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <span className="min-w-0">
                    <span className="font-display block text-2xl uppercase leading-none sm:text-3xl">Jeffrey<br />Okereafor</span>
                    <span className="mt-2.5 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--blue-bright)] sm:text-[11px] sm:tracking-[0.24em]">Chief Executive · The General</span>
                  </span>
                  <Logo size="h-12 w-12 sm:h-16 sm:w-16" />
                </figcaption>
              </div>
            </figure>
            <div>
              <h2 className="font-display text-[clamp(2.15rem,5.5vw,4.4rem)] uppercase leading-[0.92]">
                About <span className="text-[var(--blue-bright)]">Jeff</span> Worldwide
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65 sm:mt-6 sm:text-base">
                Nigeria&apos;s Number One Luxury Car Lot. From Lekki, Lagos, Jeff Worldwide deals in
                brand-new and certified Grade-A luxury automobiles — built on trust, driven by
                excellence, and delivered nationwide. Zero gbezome: what you see on the blue
                carpet is what lands in your garage.
              </p>
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {[
                  [BadgeCheck, "Certified Grade-A", "Every car is carefully selected before it ever touches the carpet."],
                  [Globe2, "Worldwide sourcing", "If it exists, The General can land it — bespoke custom orders welcome."],
                  [Truck, "Nationwide delivery", "500+ luxury cars delivered, with delivery anywhere in Nigeria."],
                  [ShieldCheck, "Built on trust", "7+ years dominating the game, driven by excellence."],
                ].map(([Icon, title, text], i) => {
                  const I = Icon as typeof BadgeCheck;
                  return (
                    <li key={title as string} className="flex items-start gap-4 py-5 sm:gap-5 sm:py-6">
                      <span className="font-display hidden pt-1 text-lg text-white/30 sm:block">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--blue)] text-white sm:h-12 sm:w-12 sm:rounded-2xl"><I size={20} /></span>
                      <span>
                        <span className="block font-extrabold">{title as string}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-white/55">{text as string}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* The Active Delivery */}
        <section id="delivery" className={`${SHELL} py-16 sm:py-20 lg:py-28`}>
          <h2 className="font-display text-[clamp(2.15rem,6vw,4.6rem)] uppercase leading-[0.92]">
            The Active <span className="text-[var(--blue)]">Delivery</span>
          </h2>
          <p className="font-display mt-4 max-w-3xl text-[clamp(1.05rem,2.6vw,1.7rem)] uppercase leading-snug text-[var(--muted)] sm:mt-6">
            We don&apos;t just sell cars. We are premium — we will always deliver premium cars.
          </p>

          <div className="no-scrollbar -mx-6 mt-11 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-6 pb-3 sm:-mx-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            <figure className="w-[min(88vw,340px)] shrink-0 snap-center overflow-hidden rounded-[1.8rem] bg-black text-white shadow-[0_24px_60px_rgba(6,9,15,.18)] md:mx-auto md:w-full md:max-w-[380px]">
              <iframe src="https://www.instagram.com/reel/DdWt-tpOlAY/embed/" title="Lexus RX350 handover reel from Jeff Worldwide on Instagram" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="block aspect-[9/17] w-full border-0 bg-black" />
              <figcaption className="px-5 py-4 sm:px-6 sm:py-5">
                <span className="font-display block text-lg uppercase">Lexus RX350 handover, Lekki</span>
                <span className="mt-1 block text-xs font-semibold text-white/55">@jeffworldwide_ · Instagram</span>
              </figcaption>
            </figure>
            <figure className="w-[min(88vw,340px)] shrink-0 snap-center overflow-hidden rounded-[1.8rem] bg-black text-white shadow-[0_24px_60px_rgba(6,9,15,.18)] md:mx-auto md:w-full md:max-w-[380px]">
              <iframe src="https://www.instagram.com/reel/Dee7cS1O4aD/embed/" title="Mercedes GLE43 AMG Coupe handover reel from Jeff Worldwide on Instagram" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="block aspect-[9/17] w-full border-0 bg-black" />
              <figcaption className="px-5 py-4 sm:px-6 sm:py-5">
                <span className="font-display block text-lg uppercase">Mercedes GLE43 AMG Coupe</span>
                <span className="mt-1 block text-xs font-semibold text-white/55">@jeffworldwide_ · Instagram</span>
              </figcaption>
            </figure>
            <figure className="w-[min(88vw,340px)] shrink-0 snap-center overflow-hidden rounded-[1.8rem] bg-black text-white shadow-[0_24px_60px_rgba(6,9,15,.18)] md:col-span-2 md:mx-auto md:w-full md:max-w-[380px] lg:col-span-1">
              <iframe src="https://www.instagram.com/reel/DIg4BDOs9S6/embed/" title="Mercedes GLA handover reel from Jeff Worldwide on Instagram" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="block aspect-[9/17] w-full border-0 bg-black" />
              <figcaption className="px-5 py-4 sm:px-6 sm:py-5">
                <span className="font-display block text-lg uppercase">Mercedes GLA handover</span>
                <span className="mt-1 block text-xs font-semibold text-white/55">@jeffworldwide_ · Instagram</span>
              </figcaption>
            </figure>
          </div>

          {/* Reviews */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-20 xl:grid-cols-4">
            {REVIEWS.map(([name, quote]) => (
              <blockquote key={name} className="rounded-[1.5rem] border border-[var(--line)] bg-white p-7 shadow-[0_16px_40px_rgba(6,9,15,.08)] sm:rounded-[1.8rem] sm:p-8">
                <Sparkles className="text-[var(--blue)]" size={20} />
                <p className="font-display mt-4 text-xl uppercase leading-snug sm:mt-5 sm:text-2xl">“{quote}”</p>
                <footer className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)] sm:mt-5 sm:text-xs sm:tracking-[0.18em]">— {name}</footer>
              </blockquote>
            ))}
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-[var(--muted)]">…amongst others. Your delivery could be next.</p>
        </section>

        {/* Questions buyers ask before they inquire */}
        <section id="faq" className="border-t border-[var(--line)] bg-white">
          <div className={`${SHELL} grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24`}>
            <div>
              <h2 className="font-display text-[clamp(2.15rem,5.5vw,4.4rem)] uppercase leading-[0.92]">
                Before You <span className="text-[var(--blue)]">Inquire</span>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-[var(--muted)]">
                Straight answers, zero gbezome. Anything else, ask The General directly.
              </p>
              <a href={wa("Hello The General, I have a question about a car at Jeff Worldwide.")}
                target="_blank" rel="noopener"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-[var(--blue)]">
                <MessageCircle size={16} /> Ask on WhatsApp
              </a>
            </div>
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {[
                ["Where is the showroom?",
                 "116 T. F. Kuboye Rd, Lekki Phase I, Lagos. Tap “Lekki, Lagos · Nationwide Delivery” at the top of this page for directions straight to the blue carpet."],
                ["Do you deliver outside Lagos?",
                 "Yes — nationwide delivery, anywhere in Nigeria. 500+ luxury cars have been delivered the Jeff Worldwide way."],
                ["The car I want is not listed. Can you get it?",
                 "That is the bespoke custom order: G-Wagon, Range Rover, Lamborghini, Land Cruiser 300, Rolls-Royce — if it exists, The General can land it. Send the exact car you want on WhatsApp."],
                ["Is the price on the card the final price?",
                 "Your final Jeff Worldwide price is confirmed on WhatsApp inquiry, before you commit to anything."],
                ["Brand new or foreign used?",
                 "Both. Brand-new cars are zero mileage, and every foreign-used car is certified Grade-A and Lagos cleared before it touches the carpet."],
              ].map(([q, a], i) => (
                <div key={q}>
                  <button type="button" aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left font-extrabold">
                    <span className="[overflow-wrap:anywhere]">{q}</span>
                    <ChevronDown size={19} className={`shrink-0 text-[var(--blue)] transition duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <p className="max-w-2xl pb-6 leading-relaxed text-[var(--muted)]">{a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get Active / Inquire */}
        <section className="bg-[var(--blue)] text-white">
          <div className={`${SHELL} flex justify-center py-12 sm:py-14`}>
            <a href={wa("Hello Jeff Worldwide, I want to get active. Please send me details on available cars.")}
              target="_blank" rel="noopener"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-black px-10 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_18px_45px_rgba(0,0,0,.35)] transition hover:-translate-y-0.5 hover:bg-white hover:text-black sm:w-auto sm:px-14 sm:text-lg">
              <MessageCircle size={20} className="shrink-0" /> Get Active / Inquire
            </a>
          </div>
        </section>

        {/* Contact & Showroom Hub / footer */}
        <footer id="contact" className="relative overflow-hidden bg-black text-white">
          <div className="relative">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_82%_8%,rgba(0,87,231,.5),transparent_46%),linear-gradient(to_top,#000,rgba(0,0,0,.72))]" />
            <div className={`${SHELL} relative pb-12 pt-16 sm:pb-14 sm:pt-20 lg:pt-28`}>
              <div className="flex items-center gap-4 sm:gap-5">
                <Logo size="h-14 w-14 sm:h-24 sm:w-24" />
                <p className="font-display text-xl uppercase leading-none sm:text-4xl">
                  <span className="text-[var(--blue-bright)]">Jeff</span> Worldwide
                  <span className="mt-2 block font-sans text-xs font-extrabold uppercase tracking-[0.24em] text-white/60">Stay Cheesed Up · Stay Active</span>
                </p>
              </div>
              <h2 className="font-display mt-9 max-w-4xl text-[clamp(2.15rem,6vw,4.8rem)] uppercase leading-[0.92] sm:mt-12">
                Contact &amp; Showroom <span className="text-[var(--blue-bright)]">Hub</span>
              </h2>
              <div className="mt-8 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-3">
                <a href="tel:+2347080401188" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-8 py-3.5 font-extrabold text-white shadow-[0_10px_40px_rgba(0,87,231,.55)] transition hover:-translate-y-0.5 hover:bg-[var(--blue-bright)] sm:py-4">
                  <Phone size={17} /> Call {CALL}
                </a>
                <a href={wa("Hello Jeff Worldwide, I want to inquire about a car.")} target="_blank" rel="noopener"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-black/40 px-8 py-3.5 font-extrabold backdrop-blur transition hover:border-[var(--blue-bright)] hover:text-[var(--blue-bright)] sm:py-4">
                  <MessageCircle size={17} /> WhatsApp {WHATSAPP}
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
                <a href="https://www.google.com/maps/dir/?api=1&destination=6.429909%2C3.461301"
                  target="_blank" rel="noopener"
                  aria-label="Get directions to Jeff Worldwide Headquarters, 116 T. F. Kuboye Rd, Lekki Phase I, Lagos"
                  className="rounded-[1.4rem] border border-white/15 bg-black/55 p-6 backdrop-blur transition hover:border-[var(--blue-bright)] sm:rounded-[1.6rem] sm:p-7">
                  <MapPin className="text-[var(--blue-bright)]" size={22} />
                  <p className="font-display mt-5 text-lg uppercase [overflow-wrap:anywhere] sm:text-xl">Headquarters</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-white/60">116 T. F. Kuboye Rd, Lekki, Lagos</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-sm font-extrabold text-[var(--blue-bright)]">Get directions <ArrowUpRight size={15} /></p>
                </a>
                <a href="tel:+2347080401188" className="rounded-[1.4rem] border border-white/15 bg-black/55 p-6 backdrop-blur transition hover:border-[var(--blue-bright)] sm:rounded-[1.6rem] sm:p-7">
                  <Phone className="text-[var(--blue-bright)]" size={22} />
                  <p className="font-display mt-5 text-lg uppercase sm:text-xl">Call</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-white/60">{CALL}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-sm font-extrabold text-[var(--blue-bright)]">Tap to call <ArrowUpRight size={15} /></p>
                </a>
                <a href={wa("Hello Jeff Worldwide, I want to inquire about a car.")} target="_blank" rel="noopener"
                  className="rounded-[1.4rem] border border-white/15 bg-black/55 p-6 backdrop-blur transition hover:border-[var(--blue-bright)] sm:rounded-[1.6rem] sm:p-7">
                  <MessageCircle className="text-[var(--blue-bright)]" size={22} />
                  <p className="font-display mt-5 text-lg uppercase sm:text-xl">WhatsApp</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-white/60">{WHATSAPP} · New arrivals and prices, straight from The General.</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-sm font-extrabold text-[var(--blue-bright)]">Chat now <ArrowUpRight size={15} /></p>
                </a>
                <a href="mailto:Jeffworldwide45@gmail.com" className="rounded-[1.4rem] border border-white/15 bg-black/55 p-6 backdrop-blur transition hover:border-[var(--blue-bright)] sm:rounded-[1.6rem] sm:p-7">
                  <Mail className="text-[var(--blue-bright)]" size={22} />
                  <p className="font-display mt-5 text-lg uppercase sm:text-xl">Email</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-white/60 [overflow-wrap:anywhere]">Jeffworldwide45@gmail.com</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-sm font-extrabold text-[var(--blue-bright)]">Send email <ArrowUpRight size={15} /></p>
                </a>
              </div>

              <nav className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-7 text-[13px] font-extrabold uppercase tracking-wide sm:mt-14 sm:gap-x-8 sm:gap-y-3 sm:pt-8 sm:text-sm" aria-label="Footer">
                <a href="#home" className="inline-flex min-h-11 items-center py-1 text-white/60 hover:text-white">Home</a>
                <a href="#about" className="inline-flex min-h-11 items-center py-1 text-white/60 hover:text-white">About</a>
                <a href="#showroom" className="inline-flex min-h-11 items-center py-1 text-white/60 hover:text-white">Showroom</a>
                <a href="#faq" className="inline-flex min-h-11 items-center py-1 text-white/60 hover:text-white">FAQ</a>
                <a href="#contact" className="inline-flex min-h-11 items-center py-1 text-white/60 hover:text-white">Contact</a>
                <a href="#home" className="ml-auto inline-flex min-h-11 items-center py-1 text-[var(--blue-bright)]">Back to top ↑</a>
              </nav>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs font-medium text-white/50">
                <p>© {new Date().getFullYear()} Jeff Worldwide · Lekki, Lagos · Nationwide delivery</p>
                <p>Chief Executive: Jeffrey Okereafor · Zero Gbezome</p>
              </div>
            </div>
          </div>
          <div aria-hidden className="font-display pointer-events-none select-none whitespace-nowrap px-2 pb-24 text-center text-[clamp(1.85rem,10vw,9.5rem)] uppercase leading-[0.85] text-white/[0.07] sm:pb-4">
            Jeff Worldwide
          </div>
        </footer>
      </main>

      {/* Phone quick actions — fleet, call and WhatsApp always one thumb away */}
      {!selected && !sortOpen && !searchFocused && (
        <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 grid grid-cols-3 gap-1 rounded-full border border-white/15 bg-black/90 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,.45)] backdrop-blur sm:hidden">
          <a href="#showroom" className="flex min-h-12 items-center justify-center gap-1.5 rounded-full text-sm font-extrabold text-white">
            <CarFront size={17} /> Fleet
          </a>
          <a href="tel:+2347080401188" className="flex min-h-12 items-center justify-center gap-1.5 rounded-full text-sm font-extrabold text-white">
            <Phone size={16} /> Call
          </a>
          <a href={wa("Hello Jeff Worldwide, I want to inquire about a car.")} target="_blank" rel="noopener"
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--blue)] text-sm font-extrabold text-white">
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      )}

      {/* Car detail overlay */}
      {selected && (
        <div ref={dialogRef} className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[rgba(0,0,0,0.78)] px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="car-dialog-title"
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
          <div className="flex min-h-full items-center justify-center py-4">
            <div className="car-dialog group w-full max-w-xl overflow-hidden rounded-[1.8rem] bg-white shadow-[0_30px_90px_rgba(0,0,0,.5)]">
              <div className="car-dialog-photo relative">
                <CarPhoto car={selected} />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--blue)] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white">{selected.badge}</span>
                <button autoFocus onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-[var(--blue)]">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 sm:p-9">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--muted)]">
                  {selected.category} · {selected.colour} · Lekki, Lagos
                </p>
                <h2 id="car-dialog-title" className="font-display mt-3 text-[clamp(2rem,5.5vw,3.1rem)] uppercase leading-[0.95] [overflow-wrap:anywhere]">{selected.name}</h2>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display whitespace-nowrap text-4xl uppercase leading-none text-[var(--blue)]">{selected.price}</span>
                </p>
                <p className="mt-5 text-lg font-medium leading-relaxed">{selected.note}</p>
                <p className="mt-2.5 leading-relaxed text-[var(--muted)]">Your final Jeff Worldwide price is confirmed on WhatsApp. Nationwide delivery available.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={wa(`Hello Jeff Worldwide, I am inquiring about the ${selected.colour} ${selected.name} (${selected.badge}, ${selected.price}). Is it still available?`)}
                    target="_blank" rel="noopener"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-6 py-3.5 font-extrabold text-white transition hover:bg-black">
                    <MessageCircle size={16} /> Inquire via WhatsApp
                  </a>
                  <a href="tel:+2347080401188" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-black px-6 py-3 font-extrabold transition hover:border-[var(--blue)] hover:text-[var(--blue)]">
                    <Phone size={16} /> {CALL}
                  </a>
                </div>
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                  <button onClick={() => setSelected(CARS[(selIdx - 1 + CARS.length) % CARS.length])}
                    className="flex min-h-11 min-w-0 max-w-[48%] items-center gap-1.5 py-2 text-left font-extrabold leading-tight text-[var(--muted)] hover:text-[var(--blue)]">
                    <ChevronLeft size={17} className="shrink-0" />
                    <span className="[overflow-wrap:anywhere]">{CARS[(selIdx - 1 + CARS.length) % CARS.length].name}</span>
                  </button>
                  <button onClick={() => setSelected(CARS[(selIdx + 1) % CARS.length])}
                    className="flex min-h-11 min-w-0 max-w-[48%] items-center gap-1.5 py-2 text-right font-extrabold leading-tight text-[var(--muted)] hover:text-[var(--blue)]">
                    <span className="[overflow-wrap:anywhere]">{CARS[(selIdx + 1) % CARS.length].name}</span>
                    <ChevronRight size={17} className="shrink-0" />
                  </button>
                </div>
                <button onClick={() => setSelected(null)} className="mt-2 min-h-11 px-2 py-2 font-extrabold text-[var(--muted)] hover:text-black">← Keep browsing</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
