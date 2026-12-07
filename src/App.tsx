import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Compass,
  Cpu,
  FolderGit2,
  Home,
  Keyboard as KeyboardIcon,
  Mail,
  Terminal,
  User,
} from "lucide-react";
import {
  Cursor,
  CursorFollow,
  CursorProvider,
} from "@/components/unlumen-ui/primitives/cursor";
import { TooltipPreview } from "@/components/unlumen-ui/primitives/tooltip-preview";
import { Highlighter } from "@/components/ui/highlighter";
import { FloatingDock, type FloatingDockItem } from "@/components/ui/floating-dock";
import { ModularType } from "@/components/ui/modular-type";
import { RebusBadge, RebusGlyph, RebusIndex } from "@/components/ui/rebus-text";
import { TopographicField } from "@/components/ui/topographic-field";
import { PageLoader, Reveal, usePrefersReducedMotionSync } from "@/components/ui/reveal";
import {
  DennyHeroSection,
  MarkConstructionSection,
} from "@/components/sections/DennyHeroAndConstruction";
import {
  FlagshipAndArchiveSection,
  FalschenLeadershipSection,
  EngineeringLabSection,
} from "@/components/sections/ProjectsAndLabSection";
import { MultiRoleSection } from "@/components/sections/MultiRoleSection";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

gsap.registerPlugin(ScrollTrigger);

const PROFILE_ACHIEVEMENTS = [
  "Gold Medal at WICE 2025 (World Invention Competition and Exhibition 2025)",
  "International Mathmatatical Genius Olympiad Runner-Up",
  "Top 10 internationally in multiple LeetCode and Codeforces contests",
  "Gold Medalist, International Science Innovation Fair 2025, Bali",
  "International Scratch Olympiad Runner-Up",
  "National Domination at 30+ National Competitions",
];

function LenisScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

function PortfolioContent() {
  const reducedMotion = usePrefersReducedMotionSync();
  const [loaderDone, setLoaderDone] = useState(reducedMotion);
  const [dockAtTop, setDockAtTop] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");
  const [atHero, setAtHero] = useState(true);
  const footerRef = useRef<HTMLDivElement>(null);
  const dockControls = useAnimationControls();
  const didMountDock = useRef(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  // Move floating dock smoothly to the top when entering the footer
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setDockAtTop(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Smooth liquid settle whenever the dock transitions between bottom and top
  useEffect(() => {
    if (!didMountDock.current) {
      didMountDock.current = true;
      return;
    }
    if (reducedMotion) return;
    dockControls.start({
      y: [7, 0],
      opacity: [0.82, 1],
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    });
  }, [dockAtTop, reducedMotion, dockControls]);

  // Keep the dock aware of the section in the reading band, and out of the hero's way.
  useEffect(() => {
    const ids = [
      "top",
      "projects",
      "lifesphere",
      "construction",
      "about",
      "disciplines",
      "falschen",
      "engineering",
      "contact",
    ];
    let raf = 0;
    const update = () => {
      raf = 0;
      const band = window.innerHeight * 0.44;
      let current = "#top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= band && rect.bottom > band) current = `#${id}`;
      }
      setActiveHref(current);
      const hero = document.getElementById("top");
      setAtHero(hero ? hero.getBoundingClientRect().bottom > 96 : false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navDockItems: FloatingDockItem[] = ([
    {
      title: "Home",
      icon: <Home className="h-full w-full" strokeWidth={1.7} />,
      href: "#top",
    },
    {
      title: "Projects",
      icon: <FolderGit2 className="h-full w-full" strokeWidth={1.7} />,
      href: "#projects",
    },
    {
      title: "LifeSphere",
      icon: <Activity className="h-full w-full" strokeWidth={1.7} />,
      href: "#lifesphere",
    },
    {
      title: "Blueprint",
      icon: <Compass className="h-full w-full" strokeWidth={1.7} />,
      href: "#construction",
    },
    {
      title: "fizzcodding",
      icon: (
        <img
          src="/assets/fz-logo-white.svg"
          alt="fz monogram"
          className="h-full w-full object-contain"
        />
      ),
      href: "#top",
    },
    {
      title: "About",
      icon: <User className="h-full w-full" strokeWidth={1.7} />,
      href: "#about",
    },
    {
      title: "A–Z Roles",
      icon: <KeyboardIcon className="h-full w-full" strokeWidth={1.7} />,
      href: "#disciplines",
    },
    {
      title: "FALSCHEN",
      icon: <Cpu className="h-full w-full" strokeWidth={1.7} />,
      href: "#falschen",
    },
    {
      title: "Stack",
      icon: <Terminal className="h-full w-full" strokeWidth={1.7} />,
      href: "#engineering",
    },
    {
      title: "Contact",
      icon: <Mail className="h-full w-full" strokeWidth={1.7} />,
      href: "#contact",
    },
  ] as FloatingDockItem[]).map((item) => ({
    ...item,
    active: item.href === activeHref,
  }));

  return (
    <CursorProvider global>
      <PageLoader onComplete={handleLoaderComplete} />
      <Cursor />
      <CursorFollow side="bottom" sideOffset={16} align="end" alignOffset={8} />

      <div className="relative min-h-screen bg-[#070708] text-[#f5f5f3]">
        <main>
          {/* 01 (DARK) — HERO & MECHANICAL FZ SKETCH */}
          <DennyHeroSection heroReady={loaderDone} />

          {/* 02 (LIGHT) — "DRAWN, THEN SHIPPED." PROJECT INDEX + LIFESPHERE */}
          <FlagshipAndArchiveSection />

          {/* 03 (DARK) — MARK CONSTRUCTION & 23.6° BLUEPRINT SCRUBBER */}
          <MarkConstructionSection />

          <section
            id="about"
            className="section-light relative overflow-hidden py-16 sm:py-24 lg:py-32"
          >
            <div
              aria-hidden="true"
              className="vignette-grid-light pointer-events-none absolute inset-0"
            />
            <TopographicField variant="light" seed={19} density={11} />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-[12px] text-neutral-500">
                  <ModularType variant="label" text="About & Methodology" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                    Hover or tap glyphs
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.04} className="max-w-4xl">
                <h2 className="font-serif text-3xl font-normal leading-[1.22] tracking-[-0.02em] text-neutral-950 sm:text-5xl">
                  <RebusBadge>Hardware,</RebusBadge> firmw
                  <RebusGlyph char="a" kind="a-apex" />
                  re, <RebusGlyph char="o" kind="o-ring" />
                  ptics, and s
                  <RebusGlyph char="o" kind="o-diamond" />
                  ftware built fr
                  <RebusGlyph char="o" kind="o-sun" />m first{" "}
                  <RebusGlyph char="p" kind="p-half" />
                  rinciples, never s
                  <RebusGlyph char="t" kind="t-cross" />
                  itched together from templates.
                </h2>
              </Reveal>

              <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
                <Reveal
                  delay={0.08}
                  className="lg:col-span-7 space-y-6 font-serif text-[17px] leading-[1.9] text-neutral-800 sm:text-[19px]"
                >
                  <p>
                    I&apos;m <RebusBadge>Faiyaz Bin Iqbal,</RebusBadge> a student
                    from Dhaka wh
                    <RebusGlyph char="o" kind="o-diamond" /> builds r
                    <RebusGlyph char="o" kind="o-ring" />
                    bots, hardware and software{" "}
                    <Highlighter action="highlight" color="#0a0a0b">
                      across the whole stack
                    </Highlighter>
                    <RebusIndex num="01" />. I cre
                    <RebusGlyph char="a" kind="a-apex" />
                    ted{" "}
                    <TooltipPreview
                      href="#lifesphere"
                      title="LifeSphere"
                      description="AI-powered caregiving ecosystem made of a wearable, a ROS2 robot, emotion AI, a face-recognition security layer and home automation."
                      image="/assets/LifeSphere1.png"
                      tag="SHIPPED"
                    >
                      LifeSphere
                    </TooltipPreview>
                    , an AI-
                    <RebusGlyph char="p" kind="p-half" />
                    owered caregiving ec
                    <RebusGlyph char="o" kind="o-sun" />
                    system made of a wearable, a ROS2 robot, emotion AI, a
                    face-recognition security layer and home automation. I f
                    <RebusGlyph char="o" kind="o-diamond" />
                    unded{" "}
                    <TooltipPreview
                      href="#falschen"
                      title="FALSCHEN · RESOR"
                      description="Research and Engineering Society of Rouf College: Science, Engineering, Research and Competitive divisions."
                      image="/assets/falschen-full.png"
                      tag="SOCIETY"
                    >
                      FALSCHEN
                    </TooltipPreview>{" "}
                    and I am president of the Research and Engineering Society
                    of Rouf College.
                  </p>

                  <p>
                    I m<RebusGlyph char="o" kind="o-ring" />
                    del mechanical <RebusGlyph char="p" kind="p-half" />
                    arts in{" "}
                    <TooltipPreview
                      href="https://www.onshape.com"
                      title="Onshape CAD"
                      description="Parametric mechanical design for robot parts, wheels, couplers, carousels and a 6-axis arm."
                      favicon="https://www.google.com/s2/favicons?domain=onshape.com&sz=128"
                      tag="MECHANICAL"
                    >
                      Onshape
                    </TooltipPreview>{" "}
                    and FreeCAD, des
                    <RebusGlyph char="i" kind="i-stylus" />
                    gn circuits in KiCad, write ESP32 firmware, and build
                    backends and interfaces with Python,{" "}
                    <TooltipPreview
                      href="https://fastapi.tiangolo.com"
                      title="FastAPI"
                      description="High-performance Python backends, real-time APIs and computer-vision inference services."
                      favicon="https://www.google.com/s2/favicons?domain=fastapi.tiangolo.com&sz=128"
                      tag="BACKEND"
                    >
                      FastAPI
                    </TooltipPreview>
                    ,{" "}
                    <TooltipPreview
                      href="https://nextjs.org"
                      title="Next.js"
                      description="Production web interfaces built with Next.js, React and TypeScript."
                      favicon="https://www.google.com/s2/favicons?domain=nextjs.org&sz=128"
                      tag="INTERFACE"
                    >
                      Next.js
                    </TooltipPreview>{" "}
                    and React
                    <RebusIndex num="02" />.
                  </p>

                  <p>
                    I des
                    <RebusGlyph char="i" kind="i-stylus" />
                    gn robotic parts from scr
                    <RebusGlyph char="a" kind="a-apex" />
                    tch, making{" "}
                    <Highlighter action="underline" color="#0a0a0b">
                      innovative engineering decisions
                    </Highlighter>
                    .{" "}
                    <RebusGlyph char="→" kind="arrow" className="mx-1" /> For{" "}
                    <Highlighter action="circle" color="#0a0a0b">
                      TEKNOFEST 2027
                    </Highlighter>
                    , I am leading the whole team for the International UAV
                    competition. I also ment
                    <RebusGlyph char="o" kind="o-diamond" />r students in robotics
                    and c
                    <RebusGlyph char="o" kind="o-ring" />
                    ding at{" "}
                    <Highlighter action="underline" color="#0a0a0b">
                      MentorMind
                    </Highlighter>
                    . Before that I was a software engineer at{" "}
                    <Highlighter action="circle" color="#0a0a0b">
                      Software Arena Limited
                    </Highlighter>{" "}
                    from 2023 to 2025
                    <RebusIndex num="03" />.
                  </p>
                </Reveal>

                <Reveal
                  delay={0.16}
                  className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white p-6 shadow-[0_14px_45px_rgba(0,0,0,0.04)] sm:p-10"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                          Faiyaz Bin Iqbal
                        </h3>
                      </div>
                      <img
                        src="/assets/fz-logo-dark.svg"
                        alt="fz mark"
                        className="h-5 w-auto opacity-85"
                      />
                    </div>

                    <ul className="mt-7 divide-y divide-black/10 text-sm leading-relaxed text-neutral-800">
                      {PROFILE_ACHIEVEMENTS.map((item) => (
                        <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-4 font-mono text-xs text-neutral-400">
                    <span>Dhaka</span>
                    <span>fizzcodding</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 05 (DARK) — A-Z KEYBOARD & INTERACTIVE ISOMETRIC SKETCHES */}
          <MultiRoleSection />

          {/* 06 (LIGHT) — FALSCHEN & RESOR LEADERSHIP */}
          <FalschenLeadershipSection />

          {/* 07 (DARK) — CAPABILITIES MATRIX & COMPLETE STACK */}
          <EngineeringLabSection />
        </main>

        {/* 08 (DARK) — MONOCHROME PUSHPIN TEAR + FIZZCODDING HALFTONE */}
        <div id="contact" ref={footerRef} className="bg-[#070708]">
          <Reveal>
            <PushpinTearFooter
              brand="fizzcodding."
              name="Faiyaz Bin Iqbal · Founder & President"
              logoHref="#top"
              logo={
                <img
                  src="/assets/fz-logo-white.svg"
                  alt="fz monogram"
                  className="h-7 w-auto"
                />
              }
              sheet="#141417"
              paper="#070708"
              sheetInk="#f5f5f3"
              paperInk="#e4e4e7"
              pinAccent="#d4d4d8"
              seed={15}
              height="clamp(620px, 85svh, 820px)"
              email="faiyaz.is.a.dev@gmail.com"
              newsletter={{
                label: "hardware notes & engineering dispatches",
                placeholder: "you@domain.com",
              }}
              status={{ label: "open for robotics & systems collaborations" }}
              mark="FZ"
              timeZone="Asia/Dhaka"
              timeLabel=""
              socials={[
                { icon: "github", label: "GitHub", href: "https://github.com/fizzcodding" },
                { icon: "linkedin", label: "LinkedIn", href: "https://bd.linkedin.com/in/faiyaz-bin-iqbal-b494162bb" },
                { icon: "ig", label: "Instagram", href: "https://www.instagram.com/ice__fizz/" },
                { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/fizzcodding/" },
                { icon: "x", label: "X", href: "https://x.com/fizz_codding" },
                { icon: "globe", label: "MentorMind", href: "https://mentormind.bd/mentor-info/fizzcodding" },
              ]}
              columns={[
                {
                  title: "index",
                  links: [
                    { label: "Projects", href: "#projects" },
                    { label: "LifeSphere", href: "#lifesphere" },
                    { label: "A–Z Roles", href: "#disciplines" },
                  ],
                  cta: { label: "work.", href: "#projects" },
                },
                {
                  title: "leadership",
                  links: [
                    { label: "FALSCHEN", href: "#falschen" },
                    { label: "Blueprint", href: "#construction" },
                    { label: "Capabilities", href: "#engineering" },
                  ],
                  cta: { label: "talk.", href: "mailto:faiyaz.is.a.dev@gmail.com" },
                },
              ]}
              sideLinks={[
                { icon: "globe", label: "dhaka", href: "#top" },
                { icon: "doc", label: "a–z roles", href: "#disciplines" },
              ]}
              chat={{ label: "say hi", href: "mailto:faiyaz.is.a.dev@gmail.com" }}
              copyright="© 2026 fizzcodding"
              credit="pull the silver pin to tear a new edge"
              handle={{ label: "@fizzcodding", href: "https://github.com/fizzcodding" }}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <HalftoneWordmarkFooter
              wordmark="fizzcodding"
              label="FIZZCODDING"
              meta="©2026 · DHAKA / FALSCHEN & LIFESPHERE"
              columns={[
                {
                  title: "Archive",
                  links: [
                    { label: "LifeSphere", href: "#lifesphere" },
                    { label: "FALSCHEN", href: "#falschen" },
                    { label: "Projects", href: "#projects" },
                  ],
                },
                {
                  title: "Index",
                  links: [
                    { label: "About", href: "#about" },
                    { label: "A–Z Roles", href: "#disciplines" },
                    { label: "Capabilities", href: "#engineering" },
                  ],
                },
                {
                  title: "Connect",
                  links: [
                    { label: "GitHub", href: "https://github.com/fizzcodding" },
                    { label: "LinkedIn", href: "https://bd.linkedin.com/in/faiyaz-bin-iqbal-b494162bb" },
                    { label: "Instagram", href: "https://www.instagram.com/ice__fizz/" },
                    { label: "Facebook", href: "https://www.facebook.com/fizzcodding/" },
                    { label: "X", href: "https://x.com/fizz_codding" },
                    { label: "MentorMind", href: "https://mentormind.bd/mentor-info/fizzcodding" },
                    { label: "Email", href: "mailto:faiyaz.is.a.dev@gmail.com" },
                  ],
                },
              ]}
              preset="night"
              palette={{
                background: "#070708",
                ink: "#d4d4d8",
                warm: "#ffffff",
              }}
              dotGap={6}
              radius={88}
              crop={0.18}
              grain={0.4}
              height="clamp(460px, 60svh, 540px)"
              className="pb-16"
            />
          </Reveal>
        </div>

        {/* PERSISTENT FLOATING NAV DOCK — glides smoothly with gooey elastic squash/stretch to top at footer */}
        <div
          className={`pointer-events-none fixed inset-0 z-50 flex flex-col px-5 transition-[opacity,visibility] duration-500 ${
            atHero ? "invisible opacity-0" : "visible opacity-100"
          } ${dockAtTop ? "justify-start pt-5" : "justify-end pb-5"}`}
        >
          <motion.div
            layout={!reducedMotion}
            animate={dockControls}
            transition={{
              layout: { type: "spring", stiffness: 185, damping: 23, mass: 0.9 },
            }}
            className="flex w-full justify-end md:justify-center"
          >
            <div className="pointer-events-auto">
              <FloatingDock
                items={navDockItems}
                position={dockAtTop ? "top" : "bottom"}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </CursorProvider>
  );
}

export default function App() {
  const reducedMotion = usePrefersReducedMotionSync();

  if (reducedMotion) {
    return <PortfolioContent />;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        duration: 1.2,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <LenisScrollTriggerSync />
      <PortfolioContent />
    </ReactLenis>
  );
}
