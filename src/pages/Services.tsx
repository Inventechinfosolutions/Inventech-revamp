import {
 Cpu,
 Search,
 PenTool,
 Shield,
 Cloud,
 Wrench,
 Smartphone,
 Database,
 Settings,
 Landmark,
 Factory,
 Wallet,
 ShoppingBag,
 HeartPulse,
 Building2,
} from"lucide-react";
import { useEffect, useRef, useState } from"react";
import { Link } from"react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function splitChars(text: string, className = "services-hero-char") {
  return text.split("").map((ch, i) =>
    ch === " " ? (
      <span key={`${text}-sp-${i}`} className="services-hero-space">
        {"\u00A0"}
      </span>
    ) : (
      <span key={`${text}-${i}`} className={className} aria-hidden>
        {ch}
      </span>
    )
  );
}

const FALLING_ICONS = [
  Cpu,
  Cloud,
  Shield,
  Database,
  PenTool,
  Settings,
  Smartphone,
  Wrench,
  Search,
  Wallet,
  HeartPulse,
  Building2,
];

const FALLING_ICON_LAYOUT = FALLING_ICONS.map((Icon, i) => ({
  Icon,
  left: 4 + ((i * 17) % 88),
  delay: (i % 8) * 0.35,
  duration: 7 + (i % 5) * 1.4,
  size: 18 + (i % 4) * 6,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
  rotate: (i % 2 === 0 ? 1 : -1) * (25 + (i % 5) * 12),
}));

export default function Services() {
 const reducedMotion = usePrefersReducedMotion();
 const [heroVisible, setHeroVisible] = useState(false);
 const titleRef = useRef<HTMLHeadingElement>(null);
 const fallLayerRef = useRef<HTMLDivElement>(null);
 const [servicesVisible, setServicesVisible] = useState(false);
 const [managedVisible, setManagedVisible] = useState(false);
 const [bannerVisible, setBannerVisible] = useState(false);
 const [industriesVisible, setIndustriesVisible] = useState(false);
 const [useCasesVisible, setUseCasesVisible] = useState(false);
 const [testimonialsVisible, setTestimonialsVisible] = useState(false);
 const [ctaVisible, setCtaVisible] = useState(false);

 const techMarquee = ["React","Angular","Python","Java","Hadoop","Azure","AWS","GCP","TensorFlow"];
 
 const heroRef = useRef<HTMLDivElement>(null);
 const servicesRef = useRef<HTMLDivElement>(null);
 const offerGridRef = useRef<HTMLDivElement>(null);
 const managedRef = useRef<HTMLDivElement>(null);
 const managedGridRef = useRef<HTMLDivElement>(null);
 const bannerRef = useRef<HTMLDivElement>(null);
 const techOrbitRef = useRef<HTMLDivElement>(null);
 const techMarqueeWrapRef = useRef<HTMLDivElement>(null);
 const techStageRef = useRef<HTMLDivElement>(null);
 const industriesRef = useRef<HTMLDivElement>(null);
 const industriesGridRef = useRef<HTMLDivElement>(null);
 const useCasesRef = useRef<HTMLDivElement>(null);
 const useCasesGridRef = useRef<HTMLDivElement>(null);
 const testimonialsRef = useRef<HTMLDivElement>(null);
 const testimonialsGridRef = useRef<HTMLDivElement>(null);
 const quoteFallRef = useRef<HTMLDivElement>(null);
 const ctaRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
 const observers = [
 { ref: heroRef, setter: setHeroVisible },
 { ref: servicesRef, setter: setServicesVisible },
 { ref: managedRef, setter: setManagedVisible },
 { ref: bannerRef, setter: setBannerVisible },
 { ref: industriesRef, setter: setIndustriesVisible },
 { ref: useCasesRef, setter: setUseCasesVisible },
 { ref: testimonialsRef, setter: setTestimonialsVisible },
 { ref: ctaRef, setter: setCtaVisible },
 ];

 const observerInstances = observers.map(({ ref, setter }) => {
 const observer = new IntersectionObserver(
 (entries) => {
 entries.forEach((entry) => {
 setter(entry.isIntersecting);
 });
 },
 {
 threshold: 0.1,
 rootMargin:"0px 0px -50px 0px",
 }
 );

 if (ref.current) {
 observer.observe(ref.current);
 }

 return { observer, ref };
 });

 return () => {
 observerInstances.forEach(({ observer, ref }) => {
 if (ref.current) {
 observer.unobserve(ref.current);
 }
 });
 };
 }, []);

 /* Uwwa-style letter stagger + SVG stroke draw for hero title */
 useEffect(() => {
   const title = titleRef.current;
   if (!title || !heroVisible) return;

   const chars = title.querySelectorAll(".services-hero-char");
   const accentChars = title.querySelectorAll(".services-hero-char-accent");
   const allChars = [...chars, ...accentChars];

   if (reducedMotion) {
     gsap.set(allChars, { opacity: 1, y: 0, clearProps: "transform" });
     return;
   }

   const ctx = gsap.context(() => {
     gsap.set(chars, { opacity: 0.12, y: 48 });
     gsap.set(accentChars, { opacity: 0, y: 56 });

     const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

     tl.to(chars, {
       opacity: 1,
       y: 0,
       duration: 0.7,
       stagger: 0.028,
     }, 0);

     tl.to(
       accentChars,
       {
         opacity: 1,
         y: 0,
         duration: 0.65,
         stagger: 0.022,
       },
       0.45
     );
   }, title);

   return () => ctx.revert();
 }, [heroVisible, reducedMotion]);

 /* Falling icons in Services hero only */
 useEffect(() => {
   const layer = fallLayerRef.current;
   if (!layer || !heroVisible || reducedMotion) return;

   const icons = gsap.utils.toArray<HTMLElement>(
     layer.querySelectorAll(".services-hero-fall-icon")
   );

   const ctx = gsap.context(() => {
     icons.forEach((el, i) => {
       const layout = FALLING_ICON_LAYOUT[i];
       gsap.set(el, {
         top: "-14%",
         left: `${layout.left}%`,
         x: 0,
         opacity: 0,
         rotate: 0,
       });

       gsap.to(el, {
         top: "112%",
         x: layout.drift,
         rotate: layout.rotate,
         duration: layout.duration,
         delay: layout.delay,
         ease: "none",
         repeat: -1,
       });

       gsap.to(el, {
         keyframes: [
           { opacity: 0, duration: 0 },
           { opacity: 0.32, duration: layout.duration * 0.12 },
           { opacity: 0.2, duration: layout.duration * 0.58 },
           { opacity: 0, duration: layout.duration * 0.3 },
         ],
         delay: layout.delay,
         ease: "none",
         repeat: -1,
       });
     });
   }, layer);

   return () => ctx.revert();
 }, [heroVisible, reducedMotion]);

 /* Key offerings: first card drops & lands, then the rest land after it */
 useEffect(() => {
   const grid = offerGridRef.current;
   if (!grid) return;

   const cards = gsap.utils.toArray<HTMLElement>(
     grid.querySelectorAll(".services-offer-card")
   );
   if (!cards.length) return;

   const [first, ...rest] = cards;

   if (!servicesVisible) {
     if (reducedMotion) {
       gsap.set(cards, { opacity: 0 });
     } else {
       gsap.set(first, { opacity: 0, y: -160, scale: 0.96 });
       gsap.set(rest, { opacity: 0, y: -120, scale: 0.94 });
     }
     return;
   }

   if (reducedMotion) {
     gsap.set(cards, { opacity: 1, y: 0, scale: 1, clearProps: "transform" });
     return;
   }

   gsap.set(first, { opacity: 0, y: -160, scale: 0.96 });
   gsap.set(rest, { opacity: 0, y: -120, scale: 0.94 });

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();

     tl.to(first, {
       opacity: 1,
       y: 0,
       scale: 1,
       duration: 0.9,
       ease: "bounce.out",
     });

     tl.to(
       rest,
       {
         opacity: 1,
         y: 0,
         scale: 1,
         duration: 0.8,
         stagger: 0.14,
         ease: "bounce.out",
       },
       "-=0.08"
     );
   }, grid);

   return () => ctx.revert();
 }, [servicesVisible, reducedMotion]);

 /* Tech banner: form a proper circle, rotate, then land into marquees */
 useEffect(() => {
   const section = bannerRef.current;
   const stage = techStageRef.current;
   const orbit = techOrbitRef.current;
   const marqueeWrap = techMarqueeWrapRef.current;
   if (!section || !stage || !orbit || !marqueeWrap) return;

   const chips = gsap.utils.toArray<HTMLElement>(
     orbit.querySelectorAll(".services-tech-chip")
   );
   const tracks = gsap.utils.toArray<HTMLElement>(
     marqueeWrap.querySelectorAll(".services-tech-track")
   );
   if (!chips.length) return;

   const getRadius = () => {
     const size = Math.min(orbit.clientWidth, orbit.clientHeight);
     return Math.max(size * 0.36, 72);
   };

   const setChipAtAngle = (chip: HTMLElement, angle: number, r: number) => {
     gsap.set(chip, {
       xPercent: -50,
       yPercent: -50,
       x: Math.cos(angle) * r,
       y: Math.sin(angle) * r,
       rotate: 0,
     });
   };

   const placeOnCircle = (r = getRadius()) => {
     chips.forEach((chip, i) => {
       const angle = (i / chips.length) * Math.PI * 2 - Math.PI / 2;
       setChipAtAngle(chip, angle, r);
     });
   };

   const collapseStage = () => {
     stage.classList.add("is-landed");
     gsap.set(stage, { minHeight: 0, height: "auto" });
     gsap.set(orbit, { display: "none", opacity: 0 });
   };

   if (!bannerVisible) {
     tracks.forEach((t) => t.classList.remove("is-scrolling"));
     stage.classList.remove("is-landed");
     gsap.set(stage, { clearProps: "minHeight,height" });
     gsap.set(orbit, { opacity: 0, display: "block" });
     gsap.set(marqueeWrap, { opacity: 0 });
     gsap.set(chips, { opacity: 0, scale: 0.5 });
     placeOnCircle();
     return;
   }

   if (reducedMotion) {
     gsap.set(marqueeWrap, { opacity: 1 });
     gsap.set(chips, { opacity: 0 });
     tracks.forEach((t) => t.classList.add("is-scrolling"));
     collapseStage();
     return;
   }

   const r = getRadius();
   placeOnCircle(r);
   stage.classList.remove("is-landed");
   gsap.set(stage, { clearProps: "minHeight,height" });
   gsap.set(orbit, { opacity: 1, display: "block" });
   gsap.set(marqueeWrap, { opacity: 0 });
   gsap.set(chips, { opacity: 0, scale: 0.4 });
   tracks.forEach((t) => t.classList.remove("is-scrolling"));

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();
     const orbitState = { angle: 0 };

     tl.to(chips, {
       opacity: 1,
       scale: 1,
       duration: 0.28,
       stagger: 0.03,
       ease: "back.out(1.4)",
     });

     tl.to({}, { duration: 0.12 });

     tl.to(orbitState, {
       angle: Math.PI * 2.1,
       duration: 1.25,
       ease: "power1.inOut",
       onUpdate: () => {
         chips.forEach((chip, i) => {
           const base = (i / chips.length) * Math.PI * 2 - Math.PI / 2;
           setChipAtAngle(chip, base + orbitState.angle, r);
         });
       },
     });

     tl.to(chips, {
       y: (i) => (i % 2 === 0 ? r * 0.85 : r * 1.15),
       x: (i) => ((i % 5) - 2) * 52,
       scale: 0.75,
       opacity: 0,
       duration: 0.38,
       stagger: 0.028,
       ease: "power2.in",
     });

     tl.to(orbit, { opacity: 0, duration: 0.12 }, "-=0.22");

     tl.to(
       marqueeWrap,
       {
         opacity: 1,
         duration: 0.28,
         ease: "power2.out",
         onStart: () => {
           tracks.forEach((t) => t.classList.add("is-scrolling"));
         },
       },
       "-=0.18"
     );

     // Collapse the empty orbit space after landing
     tl.to(
       stage,
       {
         minHeight: 0,
         duration: 0.32,
         ease: "power2.inOut",
         onComplete: collapseStage,
       },
       "-=0.1"
     );
   }, section);

   return () => ctx.revert();
 }, [bannerVisible, reducedMotion]);

 /* Managed cards: stacked cascade → extend → land into grid */
 useEffect(() => {
   const stage = managedGridRef.current;
   if (!stage) return;

   const cards = gsap.utils.toArray<HTMLElement>(
     stage.querySelectorAll(".managed-stack-card")
   );
   if (!cards.length) return;

   const stackOffsets = [
     { x: -38, y: -52, rot: -9, z: 4 },
     { x: 26, y: -20, rot: 7, z: 3 },
     { x: -16, y: 16, rot: -4, z: 2 },
     { x: 34, y: 44, rot: 8, z: 1 },
   ];

   const extendOffsets = [
     { x: -120, y: -78, rot: -13, z: 4 },
     { x: 100, y: -60, rot: 11, z: 3 },
     { x: -105, y: 72, rot: -9, z: 2 },
     { x: 125, y: 82, rot: 12, z: 1 },
   ];

   const deltaToStage = (card: HTMLElement, ox: number, oy: number) => {
     const finalCx = Number(card.dataset.finalCx);
     const finalCy = Number(card.dataset.finalCy);
     const stageW = Number(stage.dataset.stageW);
     const stageH = Number(stage.dataset.stageH);
     return {
       x: stageW / 2 + ox - finalCx,
       y: stageH / 2 + oy - finalCy,
     };
   };

   const captureFinals = () => {
     gsap.set(cards, {
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       clearProps: "transform",
     });
     const stageRect = stage.getBoundingClientRect();
     stage.dataset.stageW = String(stageRect.width);
     stage.dataset.stageH = String(stageRect.height);
     cards.forEach((card) => {
       const r = card.getBoundingClientRect();
       card.dataset.finalCx = String(r.left - stageRect.left + r.width / 2);
       card.dataset.finalCy = String(r.top - stageRect.top + r.height / 2);
     });
   };

   if (!managedVisible) {
     gsap.set(cards, { opacity: 0 });
     return;
   }

   if (reducedMotion) {
     gsap.set(cards, {
       opacity: 1,
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       clearProps: "transform,zIndex",
     });
     return;
   }

   captureFinals();

   cards.forEach((card, i) => {
     const o = stackOffsets[i] ?? stackOffsets[0];
     const d = deltaToStage(card, o.x, o.y);
     gsap.set(card, {
       opacity: 1,
       x: d.x,
       y: d.y,
       rotate: o.rot,
       scale: 0.94,
       zIndex: o.z,
       transformOrigin: "center center",
     });
   });

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();

     // Brief stacked beat
     tl.to({}, { duration: 0.08 });

     // Extend / fan out
     tl.to(cards, {
       duration: 0.28,
       ease: "power2.out",
       stagger: 0.02,
       x: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = extendOffsets[i] ?? extendOffsets[0];
         return deltaToStage(el as HTMLElement, o.x, o.y).x;
       },
       y: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = extendOffsets[i] ?? extendOffsets[0];
         return deltaToStage(el as HTMLElement, o.x, o.y).y;
       },
       rotate: (i) => extendOffsets[i]?.rot ?? 0,
       scale: 1,
     });

     // Land into final grid slots
     tl.to(cards, {
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       duration: 0.35,
       stagger: 0.03,
       ease: "power3.out",
       onComplete: () => {
         gsap.set(cards, { clearProps: "zIndex" });
       },
     });
   }, stage);

   return () => ctx.revert();
 }, [managedVisible, reducedMotion]);

 /* Industries: fly around, dash into each other, then land */
 useEffect(() => {
   const stage = industriesGridRef.current;
   if (!stage) return;

   const cards = gsap.utils.toArray<HTMLElement>(
     stage.querySelectorAll(".industry-fly-card")
   );
   if (!cards.length) return;

   const flyOffsets = [
     { x: -160, y: -90, rot: -18 },
     { x: 140, y: -110, rot: 22 },
     { x: -40, y: 120, rot: 14 },
     { x: 170, y: 40, rot: -12 },
     { x: -180, y: 30, rot: 20 },
     { x: 60, y: -130, rot: -24 },
   ];

   const dashOffsets = [
     { x: 50, y: 20, rot: 8 },
     { x: -45, y: 30, rot: -10 },
     { x: 30, y: -35, rot: 12 },
     { x: -55, y: -15, rot: -6 },
     { x: 20, y: 40, rot: -14 },
     { x: -25, y: -40, rot: 16 },
   ];

   const deltaToStage = (card: HTMLElement, ox: number, oy: number) => {
     const finalCx = Number(card.dataset.finalCx);
     const finalCy = Number(card.dataset.finalCy);
     const stageW = Number(stage.dataset.stageW);
     const stageH = Number(stage.dataset.stageH);
     return {
       x: stageW / 2 + ox - finalCx,
       y: stageH / 2 + oy - finalCy,
     };
   };

   const captureFinals = () => {
     gsap.set(cards, {
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       clearProps: "transform",
     });
     const stageRect = stage.getBoundingClientRect();
     stage.dataset.stageW = String(stageRect.width);
     stage.dataset.stageH = String(stageRect.height);
     cards.forEach((card) => {
       const r = card.getBoundingClientRect();
       card.dataset.finalCx = String(r.left - stageRect.left + r.width / 2);
       card.dataset.finalCy = String(r.top - stageRect.top + r.height / 2);
     });
   };

   if (!industriesVisible) {
     gsap.set(cards, { opacity: 0 });
     return;
   }

   if (reducedMotion) {
     gsap.set(cards, {
       opacity: 1,
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       clearProps: "transform",
     });
     return;
   }

   captureFinals();

   cards.forEach((card, i) => {
     const o = flyOffsets[i] ?? flyOffsets[0];
     const d = deltaToStage(card, o.x, o.y);
     gsap.set(card, {
       opacity: 1,
       x: d.x,
       y: d.y,
       rotate: o.rot,
       scale: 0.85,
       transformOrigin: "center center",
     });
   });

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();

     // Fly / swirl around
     tl.to(cards, {
       duration: 0.45,
       ease: "power1.inOut",
       stagger: { each: 0.03, from: "random" },
       x: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = flyOffsets[(i + 2) % flyOffsets.length];
         return deltaToStage(el as HTMLElement, o.x * 0.7, o.y * 0.7).x;
       },
       y: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = flyOffsets[(i + 2) % flyOffsets.length];
         return deltaToStage(el as HTMLElement, o.x * 0.7, o.y * 0.7).y;
       },
       rotate: (i) => (flyOffsets[i]?.rot ?? 0) * -1,
       scale: 0.92,
     });

     // Dash into each other (converge / cross)
     tl.to(cards, {
       duration: 0.32,
       ease: "power2.in",
       stagger: 0.02,
       x: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = dashOffsets[i] ?? dashOffsets[0];
         return deltaToStage(el as HTMLElement, o.x, o.y).x;
       },
       y: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = dashOffsets[i] ?? dashOffsets[0];
         return deltaToStage(el as HTMLElement, o.x, o.y).y;
       },
       rotate: (i) => dashOffsets[i]?.rot ?? 0,
       scale: 1.05,
     });

     // Small bounce clash
     tl.to(cards, {
       duration: 0.18,
       ease: "power2.out",
       x: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = dashOffsets[(i + 3) % dashOffsets.length];
         return deltaToStage(el as HTMLElement, o.x * 0.55, o.y * 0.55).x;
       },
       y: (_i, el) => {
         const i = cards.indexOf(el as HTMLElement);
         const o = dashOffsets[(i + 3) % dashOffsets.length];
         return deltaToStage(el as HTMLElement, o.x * 0.55, o.y * 0.55).y;
       },
       rotate: (i) => (dashOffsets[i]?.rot ?? 0) * -0.5,
       scale: 0.96,
     });

     // Land into grid
     tl.to(cards, {
       x: 0,
       y: 0,
       rotate: 0,
       scale: 1,
       duration: 0.4,
       stagger: 0.04,
       ease: "power3.out",
     });
   }, stage);

   return () => ctx.revert();
 }, [industriesVisible, reducedMotion]);

 /* Use cases: rise + stagger land */
 useEffect(() => {
   const grid = useCasesGridRef.current;
   if (!grid) return;

   const cards = gsap.utils.toArray<HTMLElement>(
     grid.querySelectorAll(".usecase-feature-card")
   );
   const cta = grid.parentElement?.querySelector(
     ".usecase-feature-cta"
   ) as HTMLElement | null;
   if (!cards.length) return;

   if (!useCasesVisible) {
     gsap.set(cards, { opacity: 0, y: 80, rotate: 4, scale: 0.94 });
     if (cta) gsap.set(cta, { opacity: 0, y: 24 });
     return;
   }

   if (reducedMotion) {
     gsap.set(cards, { opacity: 1, y: 0, rotate: 0, scale: 1 });
     if (cta) gsap.set(cta, { opacity: 1, y: 0 });
     return;
   }

   gsap.set(cards, { opacity: 0, y: 90, rotate: 5, scale: 0.92 });
   if (cta) gsap.set(cta, { opacity: 0, y: 28 });

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();

     tl.to(cards, {
       opacity: 1,
       y: 0,
       rotate: 0,
       scale: 1,
       duration: 0.55,
       stagger: 0.1,
       ease: "power3.out",
     });

     if (cta) {
       tl.to(
         cta,
         {
           opacity: 1,
           y: 0,
           duration: 0.4,
           ease: "power2.out",
         },
         "-=0.2"
       );
     }
   }, grid);

   return () => ctx.revert();
 }, [useCasesVisible, reducedMotion]);

 /* Testimonials: falling quotes + cards slide in */
 useEffect(() => {
   const section = testimonialsRef.current;
   const grid = testimonialsGridRef.current;
   const fallLayer = quoteFallRef.current;
   if (!section || !grid) return;

   const cards = gsap.utils.toArray<HTMLElement>(
     grid.querySelectorAll(".testimonial-feature-card")
   );
   const quotes = fallLayer
     ? gsap.utils.toArray<HTMLElement>(
         fallLayer.querySelectorAll(".testimonial-fall-quote")
       )
     : [];
   if (!cards.length) return;

   if (!testimonialsVisible) {
     gsap.set(cards, {
       opacity: 0,
       x: (i) => (i % 2 === 0 ? -60 : 60),
       y: 30,
       scale: 0.96,
     });
     if (quotes.length) gsap.set(quotes, { opacity: 0, y: -80, rotate: -12 });
     return;
   }

   if (reducedMotion) {
     gsap.set(cards, { opacity: 1, x: 0, y: 0, scale: 1 });
     if (quotes.length) gsap.set(quotes, { opacity: 0.22, y: 0, rotate: 0 });
     return;
   }

   gsap.set(cards, {
     opacity: 0,
     x: (i) => (i % 2 === 0 ? -70 : 70),
     y: 36,
     scale: 0.95,
   });
   if (quotes.length) {
     gsap.set(quotes, { opacity: 0, y: -120, rotate: -18, scale: 0.8 });
   }

   const ctx = gsap.context(() => {
     const tl = gsap.timeline();

     if (quotes.length) {
       tl.to(quotes, {
         opacity: 0.28,
         y: 0,
         rotate: 0,
         scale: 1,
         duration: 0.7,
         stagger: 0.08,
         ease: "bounce.out",
       });
     }

     tl.to(
       cards,
       {
         opacity: 1,
         x: 0,
         y: 0,
         scale: 1,
         duration: 0.55,
         stagger: 0.1,
         ease: "power3.out",
       },
       quotes.length ? "-=0.35" : 0
     );
   }, section);

   return () => ctx.revert();
 }, [testimonialsVisible, reducedMotion]);

 /* Our Key Service Offerings */
 const serviceOfferings = [
 {
 icon: <Cpu className="w-8 h-8 text-white" />,
 title:"AI-Powered Product Engineering",
 desc:"Custom product, ML integration, automated workflows, and scalable architectures",
 },
 {
 icon: <Search className="w-8 h-8 text-white" />,
 title:"Intelligent Testing & DevOps Automation",
 desc:"Predictive defect detection, smart pipelines, zero-downtime releases",
 },
 {
 icon: <PenTool className="w-8 h-8 text-white" />,
 title:"AI-Enhanced UX & Digital Experience Design",
 desc:"Adaptive UI, personalization engines, behavior analytics",
 },
 {
 icon: <Shield className="w-8 h-8 text-white" />,
 title:"Cyber Defense & Zero-Trust Security",
 desc:"Threat prediction, anomaly detection, SOC automation",
 },
 {
 icon: <Cloud className="w-8 h-8 text-white" />,
 title:"Enterprise Cloud + Data Intelligence",
 desc:"AI dashboards, data lakes, forecasting models, BI insights",
 },
 {
 icon: <Wrench className="w-8 h-8 text-white" />,
 title:"Automation & Smart Workforce Platform",
 desc:"Self-healing systems, AI bots, process optimization",
 },
 ];

 const managedServices = [
 {
 icon: Database,
 titleWhite: "Predictive IT",
 titleGold: "Operations (AIOps)",
 descBefore: "Proactive monitoring and ",
 descGold: "automated healing",
 descAfter: ".",
 },
 {
 icon: Smartphone,
 titleWhite: "Smart IT Support",
 titleGold: "Agents (GenAI)",
 descBefore: "24/7 intelligent assistance and ",
 descGold: "resolution",
 descAfter: ".",
 },
 {
 icon: Cloud,
 titleWhite: "Cloud Cost",
 titleGold: "Optimization with AI",
 descBefore: "Intelligent resource management and ",
 descGold: "savings",
 descAfter: ".",
 },
 {
 icon: Settings,
 titleWhite: "Modernization of",
 titleGold: "Legacy Systems",
 descBefore: "Seamless transformation to ",
 descGold: "modern architecture",
 descAfter: "",
 },
 ];

 const industries = [
 { icon: <Landmark className="w-8 h-8" strokeWidth={1.5} />, name:"Govt. Sector" },
 { icon: <Factory className="w-8 h-8" strokeWidth={1.5} />, name:"Manufacturing" },
 { icon: <Wallet className="w-8 h-8" strokeWidth={1.5} />, name:"FinTech" },
 { icon: <ShoppingBag className="w-8 h-8" strokeWidth={1.5} />, name:"Retail" },
 { icon: <HeartPulse className="w-8 h-8" strokeWidth={1.5} />, name:"Healthcare" },
 { icon: <Building2 className="w-8 h-8" strokeWidth={1.5} />, name:"Smart Cities" },
 ];

 const aiUseCases = [
 {
 image:"/KITS Startup–Government Bridge.png",
 title:"Automated Auditing System for Public Sector",
 desc:"Streamlined compliance and audit processes with AI-powered analysis",
 project:"KSAAD Project",
 caseStudyPath:"/case-study/ksaad",
 },
 {
 image:"/keonics-project.png",
 title:"AI-Driven Training Management & Exam Platform",
 desc:"Intelligent learning paths and automated assessment systems",
 project:"KEONICS Project",
 caseStudyPath:"/case-study/keonics",
 },
 {
 image:"/ksaad-project.png",
 title:"Startup Synergy: Innovation & Problem Resolution Portal",
 desc:"AI-powered startup hub enabling collaboration, innovation, and growth across Karnataka's ecosystem.",
 project:"KITS",
 caseStudyPath: null as string | null,
 },
 {
 image:"/bda-grievance-portal.png",
 title:"Big Data Analytics & Grievance Management Portal",
 desc:"Web-based portal for SOP-based grievance handling with role-based workflows, SLA tracking, and audit trails.",
 project:"BDA Project",
 caseStudyPath:"/case-study/bda",
 },
 ];

 return (
 <>
 {/* Full-viewport hero — bg edge to edge, not boxed by container */}
 <section
 ref={heroRef}
 className="services-page-hero relative min-h-[100svh] w-full flex flex-col justify-center items-center text-center overflow-hidden pt-20"
 >
 <div className="services-page-hero-bg" aria-hidden>
   <span className="services-page-hero-glow services-page-hero-glow--a" />
   <span className="services-page-hero-glow services-page-hero-glow--b" />
   <span className="services-page-hero-glow services-page-hero-glow--c" />
   <span className="services-page-hero-grid" />
   <span className="services-page-hero-grain" />
   <div ref={fallLayerRef} className="services-hero-fall-layer">
     {FALLING_ICON_LAYOUT.map(({ Icon, size }, i) => (
       <span
         key={i}
         className="services-hero-fall-icon"
         style={{ width: size, height: size }}
       >
         <Icon strokeWidth={1.25} />
       </span>
     ))}
   </div>
   {/* Bottom half-moon + center rays (hero only) */}
   <div className="services-hero-moon">
     <span className="services-hero-moon-ray" />
     <span className="services-hero-moon-ray services-hero-moon-ray--soft" />
     <span className="services-hero-moon-arc" />
     <span className="services-hero-moon-dust" />
   </div>
 </div>
 <div className="services-page-hero-content relative z-[2] w-full max-w-5xl mx-auto px-4 md:px-6">
 <span className={`text-lg md:text-xl text-champagne font-bold tracking-widest uppercase mb-5 block ${heroVisible ?"services-hero-tag-visible" :"services-hero-tag-hidden"}`}>
 Build Smarter Innovate Faster
 </span>
 <h1
   ref={titleRef}
   className={`services-hero-title font-display text-5xl sm:text-6xl md:text-8xl font-semibold text-white mb-8 leading-[1.05] ${
     heroVisible ? "services-hero-title-visible" : "services-hero-title-hidden"
   }`}
 >
   <span className="services-hero-line sr-only">
     Turn Your Vision into AI-Driven Reality
   </span>
   <span className="services-hero-line" aria-hidden>
     <span className="services-hero-word services-hero-word--lead">
       {splitChars("Turn")}
     </span>{" "}
     <span className="services-hero-word">{splitChars("Your")}</span>{" "}
     <span className="services-hero-word">{splitChars("Vision")}</span>
   </span>
   <span className="services-hero-line services-hero-line--accent" aria-hidden>
     <span className="services-hero-word">
       {splitChars("into", "services-hero-char-accent")}
     </span>{" "}
     <span className="services-hero-word">
       {splitChars("AI-Driven", "services-hero-char-accent")}
     </span>{" "}
     <span className="services-hero-word">
       {splitChars("Reality", "services-hero-char-accent")}
     </span>
   </span>
 </h1>
 <p className={`text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-10 ${heroVisible ?"services-hero-desc-visible" :"services-hero-desc-hidden"}`}>
 From AI automation to advanced analytics, we enable enterprises to unlock resilience, efficiency, and next-level user experiences.
 </p>
 <div className={`flex justify-center gap-4 flex-wrap ${
 heroVisible ?"services-button-left-visible" :"services-button-left-hidden"
 }`}>
 <Link to="/portfolio" className="btn-gold-border hero-cta">
 Explore Portfolio
 </Link>
 <Link to="/contact" className="btn-luxury hero-cta hero-cta-solid">
 Let's Build Together
 </Link>
 </div>
 </div>
 </section>

 <div className="pb-12 container mx-auto px-4 md:px-6 relative z-10">
 {/* Our Key Service Offerings */}
 <section ref={servicesRef} className="py-24 overflow-visible">
 <h2 className={`text-3xl md:text-4xl font-bold text-white text-center mb-4 ${servicesVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Our Key Service Offerings
 </h2>
 <p className={`text-gray-400 text-center mb-16 max-w-2xl mx-auto ${servicesVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Intelligent solutions that transform your business.
 </p>
 <div ref={offerGridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-visible">
 {serviceOfferings.map((service, idx) => (
 <div
 key={idx}
 className="services-offer-card p-8 text-left group relative overflow-hidden"
 >
 <span className="services-offer-card-sheen" aria-hidden />
 <div className="services-offer-card-icon mb-6 relative z-10">
 {service.icon}
 </div>
 <h3 className="font-display text-xl font-semibold text-white mb-3 relative z-10">
 {service.title}
 </h3>
 <p className="text-sm text-stone-400 leading-relaxed relative z-10 group-hover:text-stone-300 transition-colors">
 {service.desc}
 </p>
 </div>
 ))}
 </div>
 </section>

 {/* Tech banner — orbit, then land into scrolling marquees */}
 <section
 ref={bannerRef}
 className="services-tech-banner py-10 md:py-12 text-center mb-10 relative overflow-hidden"
 >
 <div className="services-tech-banner-shade" aria-hidden />
 <div className="services-tech-banner-glow services-tech-banner-glow-tr" aria-hidden />
 <div className="services-tech-banner-glow services-tech-banner-glow-bl" aria-hidden />
 <div className="services-tech-banner-glow services-tech-banner-glow-c" aria-hidden />
 <div className="services-tech-banner-lines" aria-hidden />

 <div className={`relative z-10 ${bannerVisible ? "services-banner-visible" : "services-banner-hidden"}`}>
 <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mb-2 px-4 tracking-tight">
 Every Solution We Build{" "}
 <span className="hero-heading-gold">Learns, Adapts, And Evolves.</span>
 </h3>

 <div ref={techStageRef} className="services-tech-stage mt-4 md:mt-5">
 <div ref={techOrbitRef} className="services-tech-orbit" aria-hidden>
 {techMarquee.map((tech, idx) => (
 <span key={tech} className="services-tech-chip">
 {tech}
 </span>
 ))}
 </div>

 <div ref={techMarqueeWrapRef} className="services-tech-marquees space-y-3">
 <div className="overflow-hidden">
 <div className="services-tech-track services-tech-track-fwd flex gap-8 md:gap-12 items-center py-2">
 {[...techMarquee, ...techMarquee].map((tech, idx) => (
 <span
 key={`f-${idx}`}
 className="text-xs md:text-sm font-bold text-champagne uppercase tracking-widest opacity-90 whitespace-nowrap"
 >
 {tech}
 </span>
 ))}
 </div>
 </div>
 <div className="overflow-hidden">
 <div className="services-tech-track services-tech-track-rev flex gap-8 md:gap-12 items-center py-2">
 {[...techMarquee, ...techMarquee].map((tech, idx) => (
 <span
 key={`r-${idx}`}
 className="text-xs md:text-sm font-bold text-champagne uppercase tracking-widest opacity-90 whitespace-nowrap"
 >
 {tech}
 </span>
 ))}
 </div>
 </div>
 </div>
 </div>
 </div>

 </section>

 {/* Managed IT & AI Transformation */}
 <section ref={managedRef} className="container mx-auto px-4 md:px-6 py-10 md:py-24 border-t border-white/5">
 <h2 className={`font-display text-3xl md:text-4xl font-semibold text-white text-center mb-2 md:mb-4 ${managedVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Managed IT &{" "}
 <span className="hero-heading-gold">AI Transformation</span>
 </h2>
 <p className={`text-gray-400 text-center mb-8 md:mb-16 max-w-2xl mx-auto ${managedVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 We enable organizations to operate faster, smarter, safer — powered by automation and intelligence.
 </p>
 <div
 ref={managedGridRef}
 className="managed-stack-stage grid md:grid-cols-2 lg:grid-cols-4 gap-6"
 >
 {managedServices.map((item) => {
 const Icon = item.icon;
 return (
 <div
 key={item.titleWhite}
 className="managed-stack-card services-provide-card p-8 text-left group relative overflow-hidden"
 >
 <span className="services-provide-card-sheen" aria-hidden />
 <span className="services-provide-card-corner" aria-hidden />
 <div className="services-card-icon-wrapper mb-6 relative z-10">
 <Icon className="w-6 h-6 text-champagne" strokeWidth={1.5} />
 </div>
 <h3 className="font-display text-xl font-semibold mb-3 relative z-10">
 <span className="text-white">{item.titleWhite}</span>{" "}
 <span className="services-card-title-gold">{item.titleGold}</span>
 </h3>
 <p className="text-sm text-stone-400 leading-relaxed relative z-10 group-hover:text-stone-300 transition-colors duration-300">
 {item.descBefore}
 <span className="services-card-desc-gold">{item.descGold}</span>
 {item.descAfter}
 </p>
 </div>
 );
 })}
 </div>
 </section>

 

 {/* Our Expertise Across Industries */}
 <section ref={industriesRef} className="industries-shade-section relative overflow-hidden py-12 md:py-24">
 <div className="industries-shade-bg" aria-hidden />
 <div className="industries-shade-glow industries-shade-glow-tl" aria-hidden />
 <div className="industries-shade-glow industries-shade-glow-br" aria-hidden />
 <div className="industries-shade-lines" aria-hidden />

 <div className="container mx-auto px-4 md:px-6 relative z-10">
 <h2 className={`font-display text-3xl md:text-4xl font-semibold text-white text-center mb-6 md:mb-16 ${industriesVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Our Expertise Across{" "}
 <span className="hero-heading-gold">Industries</span>
 </h2>
 <div
 ref={industriesGridRef}
 className="industry-fly-stage grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
 >
 {industries.map((industry, idx) => (
 <div
 key={idx}
 className="industry-fly-card industry-card flex flex-col items-center group cursor-pointer"
 >
 <div className="industry-card-icon mb-4">
 {industry.icon}
 </div>
 <span className="text-gray-300 text-sm font-medium group-hover:text-champagne-soft transition-colors">
 {industry.name}
 </span>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Featured AI Use Cases */}
 <section ref={useCasesRef} className="usecases-shade-section relative overflow-hidden py-12 md:py-24">
 <div className="usecases-shade-bg" aria-hidden />
 <div className="usecases-shade-glow usecases-shade-glow-tr" aria-hidden />
 <div className="usecases-shade-glow usecases-shade-glow-bl" aria-hidden />
 <div className="usecases-shade-lines" aria-hidden />

 <div className="container mx-auto px-4 md:px-6 relative z-10">
 <h2 className={`font-display text-3xl md:text-4xl font-semibold text-white text-center mb-3 ${useCasesVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Featured{" "}
 <span className="hero-heading-gold">AI Use Cases</span>
 </h2>
 <p className={`text-stone-400 text-center mb-12 md:mb-16 max-w-2xl mx-auto ${useCasesVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 Real world impact we create today
 </p>

 <div
 ref={useCasesGridRef}
 className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7"
 >
 {aiUseCases.map((useCase, idx) => {
 const cardClass = `usecase-feature-card group relative overflow-hidden ${
 useCase.caseStudyPath ? "cursor-pointer" : ""
 }`;
 const content = (
 <>
 <span className="usecase-feature-sheen" aria-hidden />
 <div className="usecase-feature-media">
 <img
 src={useCase.image}
 alt={useCase.title}
 className="usecase-feature-img"
 loading="lazy"
 />
 <span className="usecase-feature-index">
 {String(idx + 1).padStart(2, "0")}
 </span>
 </div>
 <div className="usecase-feature-body">
 <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-[#f0e2c4] transition-colors">
 {useCase.title}
 </h3>
 <p className="text-sm text-stone-400 leading-relaxed mb-4 group-hover:text-stone-300 transition-colors">
 {useCase.desc}
 </p>
 <span className="usecase-feature-project">{useCase.project}</span>
 </div>
 </>
 );
 return useCase.caseStudyPath ? (
 <Link key={idx} to={useCase.caseStudyPath} className={cardClass}>
 {content}
 </Link>
 ) : (
 <div key={idx} className={cardClass}>
 {content}
 </div>
 );
 })}
 </div>

 <div className="usecase-feature-cta text-center mt-10 md:mt-12">
 <Link
 to="/portfolio#case-studies"
 className="inline-block btn-luxury px-8 py-3 font-bold transition-all hover:scale-105 active:scale-95"
 >
 View Full Case Studies
 </Link>
 </div>
 </div>
 </section>

 {/* What Our Clients Say */}
 <section
 ref={testimonialsRef}
 className="testimonials-shade-section relative overflow-hidden py-12 md:py-20"
 >
 <div className="testimonials-shade-bg" aria-hidden />
 <div className="testimonials-shade-glow testimonials-shade-glow-l" aria-hidden />
 <div className="testimonials-shade-glow testimonials-shade-glow-r" aria-hidden />

 <div ref={quoteFallRef} className="testimonial-fall-layer" aria-hidden>
 {[
 { left: "8%", delay: "0s", size: "4.5rem" },
 { left: "28%", delay: "0.12s", size: "3.2rem" },
 { left: "48%", delay: "0.05s", size: "5.2rem" },
 { left: "68%", delay: "0.18s", size: "3.6rem" },
 { left: "86%", delay: "0.08s", size: "4.1rem" },
 ].map((q, i) => (
 <span
 key={i}
 className="testimonial-fall-quote"
 style={{ left: q.left, fontSize: q.size }}
 >
 “
 </span>
 ))}
 </div>

 <div className="container mx-auto px-4 md:px-6 relative z-10">
 <h2 className={`font-display text-3xl md:text-4xl font-semibold text-white text-center mb-12 md:mb-16 ${testimonialsVisible ?"services-section-title-visible" :"services-section-title-hidden"}`}>
 What Our Clients{" "}
 <span className="hero-heading-gold">Say</span>
 </h2>

 <div
 ref={testimonialsGridRef}
 className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"
 >
 {[
 {
 name: "Michael Waso",
 role: "CEO, Paperless Knowledge, Inc.",
 quote:
 "InvenTech has been a trusted partner delivering reliable, innovative technology solutions with strong execution and technical expertise.",
 },
 {
 name: "Robert Bieniek",
 role: "CEO, Customized Solutions Inc.",
 quote:
 "InvenTech has been a trusted partner for over a decade, delivering scalable infrastructure and application solutions with strong technical expertise and a consistent commitment to client success.",
 },
 ].map((testimonial, idx) => (
 <article
 key={idx}
 className="testimonial-feature-card group relative overflow-hidden"
 >
 <span className="testimonial-feature-sheen" aria-hidden />
 <span className="testimonial-feature-quote" aria-hidden>
 “
 </span>
 <div className="testimonial-feature-avatar relative z-10">
 {testimonial.name.charAt(0)}
 </div>
 <h4 className="font-display text-xl font-semibold text-white mb-1 relative z-10">
 {testimonial.name}
 </h4>
 <p className="text-sm text-champagne mb-5 relative z-10">
 {testimonial.role}
 </p>
 <p className="text-sm text-stone-400 leading-relaxed relative z-10 group-hover:text-stone-300 transition-colors">
 {testimonial.quote}
 </p>
 </article>
 ))}
 </div>
 </div>
 </section>

 {/* Final CTA card */}
 <section ref={ctaRef} className="services-final-cta-section relative overflow-hidden py-10 md:py-16">
 <div className="services-final-cta-bg" aria-hidden />
 <div className="container mx-auto px-4 md:px-6 relative z-10">
 <div
 className={`services-final-cta-card relative overflow-hidden text-center ${
 ctaVisible ? "is-visible" : ""
 }`}
 >
 <span className="services-final-cta-sheen" aria-hidden />
 <span className="services-final-cta-glow services-final-cta-glow-a" aria-hidden />
 <span className="services-final-cta-glow services-final-cta-glow-b" aria-hidden />
 <div className="relative z-10 px-6 py-10 md:px-16 md:py-16">
 <h2 className="font-display text-2xl md:text-4xl font-semibold text-white mb-3 md:mb-5 max-w-3xl mx-auto">
 Let's automate your business and build{" "}
 <span className="hero-heading-gold">intelligent products</span>{" "}
 together.
 </h2>
 <p className="text-stone-400 text-sm md:text-base mb-7 md:mb-9 max-w-xl mx-auto">
 Partner with Inventech to ship AI-powered systems that learn, adapt, and scale with you.
 </p>
 <Link
 to="/contact"
 className="inline-block btn-luxury px-8 py-3 font-semibold transition-all hover:scale-105"
 >
 Schedule Strategy Call
 </Link>
 </div>
 </div>
 </div>
 </section>

 </div>
 </>
 );
}
