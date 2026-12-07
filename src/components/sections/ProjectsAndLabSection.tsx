import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AsciiArt } from "@/components/ui/ascii-art";
import { MathGraph } from "@/components/unlumen-ui/primitives/math-graph";
import { Marquee } from "@/components/ui/marquee";
import { Highlighter } from "@/components/ui/highlighter";
import { ManuscriptFigure } from "@/components/ui/role-hairline-figures";
import {
  Dish,
  Hub,
  Padlock,
  Phone,
  Router,
} from "@lucasmarkes/hairline/react";
import FoldText from "@/components/ui/FoldText";
import { Reveal } from "@/components/ui/reveal";
import { TopographicField } from "@/components/ui/topographic-field";
import { ModularType } from "@/components/ui/modular-type";

interface ProjectEntry {
  num: string;
  title: string;
  category: string;
  year: string;
  brief: string;
  problem: string;
  architecture?: string;
  outcomesLabel?: string;
  outcomes?: string;
  role: string;
  stack: string[];
  hasPlotter?: boolean;
}

const SELECTED_PROJECTS: ProjectEntry[] = [
  {
    num: "01",
    title: "LifeSphere",
    category: "Trimodal Emotion AI & 14-Sensor Wearable Dispenser",
    year: "2026",
    brief: "End-to-end wearable biosensing, emotion inference, and automated pill dispenser ecosystem.",
    problem:
      "Fragmented health wearables log raw numbers without closed-loop intervention or multimodal emotional context.",
    architecture:
      "ESP32 wearable sampling 14 sensors wired into a deterministic sensor-to-dispenser state machine, streaming via MQTT & FastAPI to Firebase and a real-time clinical web interface.",
    outcomes:
      "Shipped full trimodal emotion AI pipeline, thoroughly tested dispense state machine, and sub-50ms live telemetry sync.",
    role: "Lead Architect — Firmware, AI, Mechanical Onshape Carousel & Full-Stack UI",
    stack: ["ESP32", "14 Sensors", "FastAPI", "MQTT", "Firebase", "Trimodal AI", "Onshape"],
  },
  {
    num: "02",
    title: "AutomatVizin",
    category: "Multimodal AI / Information Engineering",
    year: "2026",
    brief: "Multimodal Human-to-Structured Information Compiler",
    problem:
      "Human information is fragmented across photos, documents, voice, and prose; conventional OCR pipelines isolate modalities and lose context and source traceability.",
    architecture:
      "Multimodal ingestion pipeline running modality-specific extraction and compiling fields into predefined schemas with source-evidence links, confidence scoring, and ambiguity detection.",
    outcomes:
      "Designed a unified multimodal compiler architecture converting heterogeneous human inputs into schema-mapped, evidence-linked structured data.",
    role: "System Architect — Multimodal Processing, Information Extraction & Structured Data Engineering",
    stack: [
      "Multimodal AI",
      "OCR",
      "NLP",
      "Schema Mapping",
      "Information Retrieval",
      "Data Provenance",
    ],
  },
  {
    num: "03",
    title: "SafeTrail",
    category: "Robotics / Autonomous Systems / Computer Vision",
    year: "2026",
    brief: "Autonomous Visitor Safety & Navigation Ecosystem",
    problem:
      "Large museums and public exhibitions struggle with crowd navigation and emergency response; standard surveillance observes passively instead of coordinating robotic guidance.",
    architecture:
      "Distributed ecosystem combining ROS2 autonomous navigation and SLAM, BLE wristband visitor dispatch, aerial drone monitoring, and computer-vision facial recognition.",
    outcomes:
      "Designed an integrated ground-robotics, BLE dispatch, UAV surveillance, and CV safety architecture for coordinated visitor situational awareness.",
    role: "System Architect — ROS2 Robotics, Autonomous Navigation, Computer Vision & Distributed Safety Systems",
    stack: ["ROS2", "SLAM", "BLE", "Computer Vision", "Facial Recognition", "UAV Systems"],
  },
  {
    num: "04",
    title: "GhostNet",
    category: "Cybersecurity / Machine Learning / Network Intelligence",
    year: "2025",
    brief: "Behavioral Network Anomaly Detection & Threat Intelligence",
    problem:
      "Signature-based network security misses unseen threats and subtle behavioral deviations hidden inside legitimate-looking traffic.",
    architecture:
      "Live network metadata monitoring pipeline using PyTorch and Scikit-learn models to establish behavioral baselines, score anomalies, and prioritize suspicious events.",
    outcomes:
      "Designed a behavioral network intelligence pipeline integrating live metadata analysis, ML anomaly detection, and threat prioritization.",
    role: "Lead Developer — Network Intelligence, Machine Learning & Anomaly Detection",
    stack: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "Network Traffic Analysis",
      "Anomaly Detection",
    ],
  },
  {
    num: "05",
    title: "AeroHeil",
    category: "Research Concept / Aerospace Engineering",
    year: "2026",
    brief: "Physics-Constrained Autonomous Aerodynamic Reconstruction",
    problem:
      "Structural damage or control-surface failure invalidates an aircraft's nominal aerodynamic model and operating envelope, jeopardizing controllability.",
    architecture:
      "Physics-constrained ML framework combining aerodynamic modeling with Kalman-filter state estimation to infer altered dynamics and regenerate viable control envelopes online.",
    outcomesLabel: "Research Objectives",
    outcomes:
      "Develop online aerodynamic parameter estimation, damage-aware flight-dynamics reconstruction, and adaptive envelope generation independent of the nominal model.",
    role: "Research Lead — Aerospace Modeling, Physics-Constrained Machine Learning & Flight Dynamics",
    stack: [
      "Python",
      "Physics-Informed ML",
      "Kalman Filtering",
      "Aerodynamic Modeling",
      "Flight Dynamics",
    ],
  },
  {
    num: "06",
    title: "Convergō",
    category: "Optics and experimental physics research",
    year: "2026",
    brief: "Phase-accumulation effects on interference visibility in a Mach-Zehnder interferometer",
    problem:
      "Interference visibility is expected to fall only with decoherence. Whether phase accumulation alone produces a measurable, repeatable change is still untested on a student-scale optical bench.",
    architecture:
      "A two-path HeNe interferometer with a piezo-driven phase scan, photodiode intensity capture, and a fitted visibility model I = (I₀/2)(1 + V cos φ) across multiple coherence lengths.",
    outcomesLabel: "Experimental Outcomes",
    outcomes:
      "Bench data and a fitted visibility curve that quantify how phase accumulation shifts fringe contrast, plotted live below.",
    role: "Co-experimenter — optical alignment, phase scanning, and visibility analysis",
    stack: ["Mach-Zehnder", "Interferometry", "Optics", "Data Fitting"],
    hasPlotter: true,
  },
];

interface LifeSphereSubsystem {
  code: string;
  name: string;
  subtitle: string;
  bullets: string[];
  tags: string[];
  fullWidth?: boolean;
  figure: "phone" | "dish" | "hub" | "padlock" | "router";
}

function SubsystemFigure({ kind }: { kind: LifeSphereSubsystem["figure"] }) {
  const props = {
    theme: "light" as const,
    play: true,
    intensity: 0.6,
    className: "h-full w-full",
  };
  switch (kind) {
    case "phone":
      return <Phone {...props} />;
    case "dish":
      return <Dish {...props} />;
    case "hub":
      return <Hub {...props} />;
    case "padlock":
      return <Padlock {...props} />;
    case "router":
      return <Router {...props} />;
  }
}

const LIFESPHERE_SUBSYSTEMS: LifeSphereSubsystem[] = [
  {
    code: "SYS-01",
    name: "Vital32",
    subtitle: "ESP32 wearable telemetry band",
    bullets: [
      "14 bio-signals sampled at 200 Hz",
      "ECG sensing",
      "fever early warning from temperature trends (experimental, not a diagnostic)",
      "streams to a shared Firebase backbone",
    ],
    tags: ["ESP32", "ECG", "Firebase"],
    fullWidth: true,
    figure: "phone",
  },
  {
    code: "SYS-02",
    name: "HollowRover",
    subtitle: "ROS2 mobile care robot",
    bullets: [
      "ROS2 navigation with LiDAR SLAM and UWB positioning",
      "RDK X5 main compute with dual ESP32 controllers",
      "custom printed wheels",
      "6-axis arm with swappable end effector (in progress)",
    ],
    tags: ["ROS2", "SLAM", "UWB", "LiDAR"],
    figure: "dish",
  },
  {
    code: "SYS-03",
    name: "SphereAI",
    subtitle: "Trimodal emotion intelligence",
    bullets: [
      "Whisper speech-to-text layer",
      "Librosa prosody and acoustic analysis",
      "Firebase biomarker correlation",
      "trimodal affect fusion model",
    ],
    tags: ["Whisper", "Librosa", "Firebase", "Trimodal"],
    figure: "hub",
  },
  {
    code: "SYS-04",
    name: "EntryGuard",
    subtitle: "Face recognition security layer",
    bullets: [
      "FastAPI service",
      "InsightFace face recognition with MediaPipe",
      "ONNX Runtime inference",
      "annotated live video stream",
    ],
    tags: ["FastAPI", "InsightFace", "MediaPipe", "ONNX"],
    figure: "padlock",
  },
  {
    code: "SYS-05",
    name: "HollowCore",
    subtitle: "Home automation orchestrator",
    bullets: [
      "20-slot medicine carousel (NEMA17 stepper with encoder feedback)",
      "Firebase medication reminders",
      "MQTT device bus",
      "voice and schedule triggers",
    ],
    tags: ["MQTT", "Firebase", "NEMA17"],
    figure: "router",
  },
];

// Exact Capabilities Matrix copy specified by user
const DESIGN_CAPABILITIES = [
  {
    title: "Mechanical CAD",
    detail:
      "Onshape and FreeCAD. 3D-printed robot parts in PETG, TPU and PLA: wheels, couplers and a 6-axis arm.",
  },
  {
    title: "Electronics & PCB",
    detail:
      "KiCad and EasyEDA. ESP32 boards, sensors, motor drivers and a 2-layer PCB for the medicine dispenser, in progress.",
  },
  {
    title: "Optics & Experimental Physics",
    detail: "Mach-Zehnder interferometer experiments on interference visibility.",
  },
  {
    title: "Graphic Design",
    detail: "A side quest. Figma, Illustrator and Photoshop.",
  },
];

const PRODUCTION_CAPABILITIES = [
  {
    title: "Embedded Firmware",
    detail:
      "ESP32 in C++ and Arduino, sensors, stepper and servo control, MQTT and Firebase.",
  },
  {
    title: "Robotics",
    detail: "ROS2, LiDAR SLAM and UWB positioning.",
  },
  {
    title: "AI",
    detail:
      "Trimodal emotion pipeline with Whisper and Librosa, and face recognition with InsightFace and MediaPipe, in Python.",
  },
  {
    title: "Web & Algorithms",
    detail: "React, Next.js, TypeScript and FastAPI, plus competitive programming.",
  },
];

interface StackItem {
  name: string;
  icon?: string; // Simple Icons slug -> https://cdn.simpleicons.org/{slug}/{hex}
}

const CODE_AND_APP_STACK: StackItem[] = [
  // Programming (Core + Familiar)
  { name: "C++", icon: "cplusplus" },
  { name: "C", icon: "c" },
  { name: "Java", icon: "openjdk" },
  { name: "Python", icon: "python" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Rust", icon: "rust" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Dart", icon: "dart" },
  { name: "Kotlin", icon: "kotlin" },
  { name: "Ruby", icon: "ruby" },
  { name: "Erlang", icon: "erlang" },
  { name: "Haskell", icon: "haskell" },
  { name: "C#", icon: "dotnet" },
  // Frontend + Backend + Mobile
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Vite", icon: "vite" },
  { name: "ShadCN", icon: "shadcnui" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "Flask", icon: "flask" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "Express.js", icon: "express" },
  { name: ".NET", icon: "dotnet" },
  { name: "Flutter", icon: "flutter" },
  { name: "React Native", icon: "react" },
];

const AI_DATA_SYSTEMS_STACK: StackItem[] = [
  // AI / ML
  { name: "PyTorch", icon: "pytorch" },
  { name: "TensorFlow", icon: "tensorflow" },
  { name: "scikit-learn", icon: "scikitlearn" },
  { name: "OpenCV", icon: "opencv" },
  { name: "Pandas", icon: "pandas" },
  { name: "SciPy", icon: "scipy" },
  // Databases / Cloud
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MS SQL", icon: "microsoftsqlserver" },
  { name: "MySQL", icon: "mysql" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Redis", icon: "redis" },
  { name: "Firebase", icon: "firebase" },
  { name: "Supabase", icon: "supabase" },
  // Linux / Systems + Dev Tools + AI Stack
  { name: "Linux", icon: "linux" },
  { name: "Bash", icon: "gnubash" },
  { name: "Nix", icon: "nixos" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "CMake", icon: "cmake" },
  { name: "Nginx", icon: "nginx" },
  { name: "NPM", icon: "npm" },
  { name: "Yarn", icon: "yarn" },
  { name: "Gradle", icon: "gradle" },
  { name: "Postman", icon: "postman" },
  { name: "Claude Code", icon: "anthropic" },
  { name: "Codex", icon: "openai" },
  { name: "Antigravity" },
  { name: "Cursor", icon: "cursor" },
  { name: "Kiro" },
];

const ROBOTICS_ELECTRONICS_STACK: StackItem[] = [
  { name: "ROS2", icon: "ros" },
  { name: "SLAM" },
  { name: "Arduino", icon: "arduino" },
  { name: "ESP32", icon: "espressif" },
  { name: "Raspberry Pi", icon: "raspberrypi" },
  { name: "RDK X5" },
  { name: "PlatformIO", icon: "platformio" },
  { name: "Embedded Firmware" },
  { name: "Sensors" },
  { name: "Motors" },
  { name: "Servos" },
  { name: "Microcontrollers" },
  { name: "Circuit Prototyping" },
  { name: "EasyEDA", icon: "easyeda" },
  { name: "KiCad", icon: "kicad" },
];

const MECHANICS_DESIGN_STACK: StackItem[] = [
  { name: "Onshape", icon: "onshape" },
  { name: "Fusion 360", icon: "autodesk" },
  { name: "FreeCAD", icon: "freecad" },
  { name: "MATLAB" },
  { name: "Mechanical Design" },
  { name: "Simulation" },
  { name: "Figma", icon: "figma" },
  { name: "Adobe Illustrator", icon: "adobeillustrator" },
  { name: "Photoshop", icon: "adobephotoshop" },
  { name: "After Effects", icon: "adobeaftereffects" },
  { name: "Canva", icon: "canva" },
  { name: "Inkscape", icon: "inkscape" },
];

function CustomStackSvg({ name }: { name: string }) {
  switch (name) {
    case "MATLAB":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current opacity-90">
          <path d="M6 42 L20 34 L31 12 L42 6 L58 46 L44 54 L36 39 L24 44 L18 52 Z" />
        </svg>
      );
    case "Servos":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="5">
          <rect x="10" y="20" width="44" height="34" rx="5" />
          <rect x="12" y="10" width="40" height="8" rx="4" fill="currentColor" stroke="none" />
          <circle cx="32" cy="37" r="6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Motors":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="5">
          <rect x="12" y="16" width="34" height="32" rx="6" />
          <line x1="18" y1="25" x2="40" y2="25" strokeWidth="4" />
          <line x1="18" y1="32" x2="40" y2="32" strokeWidth="4" />
          <line x1="18" y1="39" x2="40" y2="39" strokeWidth="4" />
          <rect x="46" y="26" width="12" height="12" rx="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Circuit Prototyping":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="4.5" strokeLinecap="round">
          <circle cx="14" cy="14" r="5" fill="currentColor" stroke="none" />
          <circle cx="50" cy="14" r="5" fill="currentColor" stroke="none" />
          <circle cx="14" cy="50" r="5" fill="currentColor" stroke="none" />
          <circle cx="50" cy="50" r="5" fill="currentColor" stroke="none" />
          <rect x="24" y="24" width="16" height="16" rx="2" fill="currentColor" stroke="none" />
          <path d="M14 19 V32 H24 M50 19 V32 H40 M32 24 V14 H45 M32 40 V50 H19" />
        </svg>
      );
    case "Sensors":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="5" strokeLinecap="round">
          <circle cx="32" cy="44" r="7" fill="currentColor" stroke="none" />
          <path d="M20 31 A17 17 0 0 1 44 31" />
          <path d="M11 22 A30 30 0 0 1 53 22" />
        </svg>
      );
    case "Microcontrollers":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="4.5" strokeLinecap="round">
          <rect x="18" y="18" width="28" height="28" rx="4" fill="currentColor" stroke="none" />
          <path d="M24 7 V18 M32 7 V18 M40 7 V18 M24 46 V57 M32 46 V57 M40 46 V57 M7 24 H18 M7 32 H18 M7 40 H18 M46 24 H57 M46 32 H57 M46 40 H57" />
        </svg>
      );
    case "Embedded Firmware":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="10" width="44" height="44" rx="7" />
          <path d="M22 24 L30 32 L22 40 M34 40 H44" />
        </svg>
      );
    case "SLAM":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="4.5" strokeLinecap="round">
          <circle cx="32" cy="32" r="22" />
          <circle cx="32" cy="32" r="11" />
          <line x1="32" y1="32" x2="48" y2="16" />
        </svg>
      );
    case "Mechanical Design":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="6" strokeLinecap="round">
          <circle cx="32" cy="32" r="14" />
          <path d="M32 6 V13 M32 51 V58 M6 32 H13 M51 32 H58 M13 13 L18 18 M46 46 L51 51 M51 13 L46 18 M18 46 L13 51" />
        </svg>
      );
    case "Simulation":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current opacity-90" strokeWidth="5" strokeLinecap="round">
          <path d="M8 40 Q20 12 32 32 T56 24" />
          <path d="M8 50 H56" strokeWidth="4" />
        </svg>
      );
    default:
      return null;
  }
}

function StackPill({
  item,
  inverted = false,
}: {
  item: StackItem;
  inverted?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconColor = inverted ? "0a0a0b" : "ffffff";
  const customSvg = !item.icon ? CustomStackSvg({ name: item.name }) : null;

  return (
    <div
      data-cursor={item.name}
      className={
        inverted
          ? "group/pill relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-white px-4 py-2 text-neutral-950 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/lane:opacity-45 hover:!-translate-y-1 hover:!scale-[1.07] hover:!bg-[#0a0a0b] hover:!text-white hover:!opacity-100 hover:shadow-[0_10px_28px_rgba(255,255,255,0.14)]"
          : "group/pill relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl bg-[#101012] px-4 py-2.5 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/lane:opacity-45 hover:!-translate-y-1 hover:!scale-[1.07] hover:!bg-white hover:!text-neutral-950 hover:!opacity-100 hover:shadow-[0_10px_28px_rgba(255,255,255,0.18)]"
      }
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover/pill:translate-x-[420%]"
      />
      {item.icon && !imgFailed ? (
        <img
          src={`https://cdn.simpleicons.org/${item.icon}/${iconColor}`}
          alt=""
          loading="lazy"
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          className="relative z-10 h-4 w-4 shrink-0 object-contain opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:scale-125 group-hover/pill:-rotate-12 group-hover/pill:invert"
        />
      ) : customSvg ? (
        <span className="relative z-10 inline-flex shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:scale-125 group-hover/pill:-rotate-12">
          {customSvg}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={
            inverted
              ? "relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-950/60 transition-all duration-300 group-hover/pill:scale-150 group-hover/pill:bg-white"
              : "relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50 transition-all duration-300 group-hover/pill:scale-150 group-hover/pill:bg-neutral-950"
          }
        />
      )}
      <span className="relative z-10 font-display text-sm font-medium whitespace-nowrap transition-transform duration-300 group-hover/pill:translate-x-0.5">
        {item.name}
      </span>
    </div>
  );
}

/**
 * Telemeyr-inspired Monochrome Dot-Cluster Visualizer
 */
function DotClusterPillar({
  activeIdx,
  seed,
}: {
  activeIdx: number;
  seed: number;
}) {
  const dots = Array.from({ length: 36 }, (_, i) => {
    const row = Math.floor(i / 6);
    const col = i % 6;
    const dist = Math.hypot(row - 2.5, col - 2.5);
    const phase = ((i * 7 + seed * 13 + activeIdx * 11) % 17) / 17;
    const scale = dist < 2.4 ? 1 : phase > 0.35 ? 0.75 : 0.35;
    return { i, scale, opacity: dist < 2.2 ? 0.9 : phase * 0.65 };
  });

  return (
    <div className="grid grid-cols-6 gap-2 p-3">
      {dots.map((d) => (
        <motion.span
          key={d.i}
          animate={{
            scale: d.scale,
            opacity: d.opacity,
          }}
          transition={{ duration: 0.35 }}
          className="h-2 w-2 rounded-full bg-white"
        />
      ))}
    </div>
  );
}

export function FlagshipAndArchiveSection() {
  const [hoveredProjIdx, setHoveredProjIdx] = useState<number>(0);
  const dossierRef = useRef<HTMLDivElement>(null);

  const activeProject = SELECTED_PROJECTS[hoveredProjIdx] ?? SELECTED_PROJECTS[0];

  const handleSelectProject = (idx: number, scrollOnTouch = false) => {
    setHoveredProjIdx(idx);
    if (scrollOnTouch && typeof window !== "undefined" && window.innerWidth < 1024) {
      dossierRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <>
      {/* ================================================================= */}
      {/* SECTION 2 (LIGHT): "DRAWN, THEN SHIPPED." TEXT-ONLY HOVER INDEX   */}
      {/* ================================================================= */}
      <section
        id="projects"
        className="section-light relative overflow-hidden py-16 sm:py-24 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="vignette-grid-light pointer-events-none absolute inset-0"
        />
        <TopographicField variant="light" seed={29} density={10} />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="text-[12px] text-neutral-500">
                  <ModularType variant="label" text="Selected Index // 01 - 06" />
                </div>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
                  <FoldText
                    text="Drawn, then shipped."
                    trigger="scroll"
                    splitBy="char"
                    stagger={0.03}
                    hoverRefold
                  />
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-neutral-600">
                Hover or focus any project row below to inspect the core problem
                solved, technical architecture, and shipped outcomes — pure
                typographic clarity with zero clutter.
              </p>
            </div>
          </Reveal>

          {/* 12-Col Split: Left Numbered Index List (7 cols) / Right Full-Height Specification Card (5 cols, zero scrollbar) */}
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left 7 cols: Vertical Numbered Index List */}
            <Reveal delay={0.08} className="lg:col-span-7 divide-y divide-black/[0.07]">
              {SELECTED_PROJECTS.map((proj, idx) => {
                const isActive = idx === hoveredProjIdx;
                return (
                  <div
                    key={proj.num}
                    onMouseEnter={() => handleSelectProject(idx, false)}
                    onFocus={() => handleSelectProject(idx, false)}
                    onClick={() => handleSelectProject(idx, true)}
                    tabIndex={0}
                    data-cursor={`Inspect ${proj.title}`}
                    className={`group cursor-pointer py-6 transition-all duration-200 outline-none ${
                      isActive ? "pl-3" : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex min-w-0 items-baseline gap-3 sm:gap-5">
                        <span className="font-condensed text-base font-bold tabular-nums text-neutral-400 group-hover:text-neutral-950 sm:text-lg">
                          {proj.num}
                        </span>
                        <h3 className="truncate font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                        <span className="hidden font-mono text-xs text-neutral-500 sm:inline text-right">
                          {proj.category}
                        </span>
                        <span className="font-mono text-xs text-neutral-400 tabular-nums">
                          {proj.year}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-neutral-950"
                              : "text-neutral-400"
                          }`}
                        />
                      </div>
                    </div>
                    <p className="mt-2 pl-7 text-sm text-neutral-600 sm:pl-10">
                      {proj.brief}
                    </p>
                  </div>
                );
              })}
            </Reveal>

            {/* Right 5 cols: Naturally Matches Full Height of the Selected Index List (Zero Scrollbar) */}
            <Reveal delay={0.14} className="lg:col-span-5 flex">
              <div ref={dossierRef} className="flex w-full flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-5 shadow-[0_16px_50px_rgba(0,0,0,0.05)] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-neutral-400">
                        <span>SPECIFICATION // {activeProject.num}</span>
                        <span>{activeProject.year}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                        {activeProject.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-neutral-500">
                        {activeProject.category}
                      </p>

                      <div className="mt-5 space-y-3.5 text-[13px] leading-relaxed">
                        <div>
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                            Core Problem
                          </div>
                          <p className="mt-1 text-neutral-700">
                            {activeProject.problem}
                          </p>
                        </div>

                        {activeProject.architecture && (
                          <div>
                            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                              Technical Architecture
                            </div>
                            <p className="mt-1 text-neutral-700">
                              {activeProject.architecture}
                            </p>
                          </div>
                        )}

                        {activeProject.outcomes && (
                          <div>
                            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                              {activeProject.outcomesLabel ?? "Shipped Outcomes"}
                            </div>
                            <p className="mt-1 font-medium text-neutral-950">
                              {activeProject.outcomes}
                            </p>
                          </div>
                        )}

                        <div>
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                            Role
                          </div>
                          <p className="mt-1 text-neutral-700">
                            {activeProject.role}
                          </p>
                        </div>
                      </div>

                      {/* Embedded Interactive Mach-Zehnder Visibility Plotter for Convergō */}
                      {activeProject.hasPlotter && (
                        <div className="mt-4">
                          <MathGraph
                            compact
                            initialExpressions={[
                              "0.5*(1+cos(x))",
                              "0.5*(1+0.6*cos(x))",
                            ]}
                            xMin={-2 * Math.PI}
                            xMax={2 * Math.PI}
                            resolution={420}
                            showGrid
                            showLabels
                            animated
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-3">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-[11px] font-medium text-neutral-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>

          <div id="lifesphere" className="mt-20 pt-10 sm:mt-28 sm:pt-16">
            {/* Top Split: Left Editorial Copy  |  Right Pure Floating Interactive ASCII Art */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-6 flex flex-col items-start">
                <div className="text-[12px] text-neutral-500">
                  <ModularType variant="label" text="The spotlight of this year" />
                </div>

                <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
                  <FoldText
                    text="LifeSphere"
                    trigger="scroll"
                    splitBy="char"
                    stagger={0.035}
                    hoverRefold
                  />
                </h3>

                <h4 className="mt-6 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                  <FoldText
                    text="Five subsystems. One ecosystem."
                    trigger="scroll"
                    splitBy="word"
                    stagger={0.045}
                  />
                </h4>

                <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  <p>
                    LifeSphere is an AI-powered autonomous caregiving ecosystem
                    designed to sense, interpret, and respond. The system links
                    wearable telemetry, robotics, emotion intelligence, home
                    security, and automation into one accountable loop.
                  </p>
                  <p>
                    Recognized with eleven national and international awards,
                    including Gold at the International Science Innovation Fair
                    2025 in Bali and Gold Medal and a Special Award at the 7th
                    World Invention Competition and Exhibition 2025.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="lg:col-span-6">
                <div className="relative flex min-h-[260px] w-full items-center justify-center sm:min-h-[380px] lg:min-h-[440px]">
                  <AsciiArt
                    src="/assets/LifeSphere2.png"
                    resolution={68}
                    charset=" .:-=+*#%@"
                    color="#0a0a0b"
                    animationStyle="fade"
                    animationDuration={1.4}
                    animateOnView
                    className="h-[260px] w-full sm:h-[380px] lg:h-[440px]"
                  />
                </div>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2">
              {LIFESPHERE_SUBSYSTEMS.map((sys, idx) => (
                <Reveal
                  key={sys.code}
                  delay={idx * 0.08}
                  className={sys.fullWidth ? "md:col-span-2" : ""}
                >
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-5 shadow-[0_14px_45px_rgba(0,0,0,0.04)] sm:p-8">
                    <div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="min-w-0">
                          <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-neutral-400">
                            {sys.code}
                          </div>

                          <div className="mt-3">
                            <h5 className="font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                              {sys.name}
                            </h5>
                            <p className="mt-1 font-mono text-xs text-neutral-500">
                              {sys.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="-mr-2 -mt-2 h-20 w-24 shrink-0 opacity-90 sm:-mt-3 sm:h-24 sm:w-28">
                          <SubsystemFigure kind={sys.figure} />
                        </div>
                      </div>

                      <ul
                        className={`mt-5 gap-x-8 gap-y-2 text-sm leading-relaxed text-neutral-700 ${
                          sys.fullWidth
                            ? "grid grid-cols-1 md:grid-cols-2"
                            : "space-y-2"
                        }`}
                      >
                        {sys.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-950"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                      {sys.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#f5f5f3] px-3 py-1 font-mono text-[11px] font-medium text-neutral-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * SECTION 6 (LIGHT): WHAT I AM LEADING RIGHT NOW — FALSCHEN & RESOR
 * Founder & President. Humanized copy. Four divisions: Science, Engineering, Research (with Hairline Folio icon), Competitive.
 */
export function FalschenLeadershipSection() {
  return (
    <section
      id="falschen"
      className="section-light relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="vignette-grid-light pointer-events-none absolute inset-0"
      />
      <TopographicField variant="light" seed={43} density={10} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="text-[12px] text-neutral-500">
                <ModularType variant="label" text="What I Am Leading · Founder & President" />
              </div>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
                <FoldText
                  text="FALSCHEN · RESOR"
                  trigger="scroll"
                  splitBy="char"
                  stagger={0.03}
                  hoverRefold
                />
              </h2>
              <p className="mt-1 font-condensed text-xl font-medium tracking-wide text-neutral-600 sm:text-2xl">
                Research and Engineering Society of Rouf College
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-neutral-600">
              I founded FALSCHEN and serve as President of RESOR, our student
              research and engineering society at Rouf College. We built a place
              where curious students actually get trained, build things that
              work, and go compete globally.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-3xl bg-white p-6 shadow-[0_14px_45px_rgba(0,0,0,0.04)] sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-400">
                <span>FALSCHEN / RESOR</span>
                <span>FOUNDER &amp; PRESIDENT</span>
              </div>

              <div className="my-8 flex items-center justify-center">
                <img
                  src="/assets/falschen-full.png"
                  alt="FALSCHEN — Research and Engineering Society of Rouf College"
                  className="max-h-56 w-full object-contain grayscale contrast-125"
                />
              </div>

              <div className="flex flex-col items-center gap-3 rounded-2xl bg-[#f5f5f3] p-4 text-center sm:flex-row sm:justify-between sm:text-right">
                <img
                  src="/assets/falschen-nobg.png"
                  alt="FALSCHEN transparent crest"
                  className="h-12 w-auto object-contain grayscale contrast-125"
                />
                <div className="font-mono text-xs text-neutral-600">
                  <div className="font-semibold text-neutral-950">
                    Research &amp; Engineering Society
                  </div>
                  <div>Birshreshtha Munshi Abdur Rouf Public College</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-3xl bg-white p-6 shadow-[0_14px_45px_rgba(0,0,0,0.04)] sm:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                Training students from scratch,{" "}
                <Highlighter action="underline" color="#0a0a0b">
                  letting people rise
                </Highlighter>
                , and putting real work on global stages.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                As Founder and President, I run four divisions inside FALSCHEN
                and RESOR. Whether someone walks in wanting to argue about
                nuclear reactions, wire their first robot, learn how real
                academic research works, or fly out to an international
                hackathon, they get a real track to grow.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* 01 / Science Division */}
                <div className="rounded-2xl bg-[#f5f5f3] p-5">
                  <div className="text-[11px] text-neutral-500">
                    <ModularType variant="label" text="01 / Science Division" />
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-neutral-950">
                    Chemistry, Nuclear &amp; Core Science
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    Where we dig into chemistry, nuclear physics, and the weird
                    corners of fundamental science — debating mechanisms,
                    breaking down real phenomena, and pushing past textbook
                    memorization.
                  </p>
                </div>

                {/* 02 / Engineering Division */}
                <div className="rounded-2xl bg-[#f5f5f3] p-5">
                  <div className="text-[11px] text-neutral-500">
                    <ModularType variant="label" text="02 / Engineering Division" />
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-neutral-950">
                    Mechanical, Electrical, Robotics &amp; Computing
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    Hands-on training across mechanical CAD, circuits, robotics,
                    and software. We teach beginners from the ground up and give
                    them the room to own projects and rise into strong builders.
                  </p>
                </div>

                {/* 03 / Research Division with custom Hairline Folio Icon */}
                <div className="rounded-2xl bg-[#f5f5f3] p-5 sm:col-span-2">
                  <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <div className="text-[11px] text-neutral-500">
                        <ModularType variant="label" text="03 / Research Division" />
                      </div>
                      <div className="mt-1 font-display text-base font-bold text-neutral-950">
                        Research Training, Paper Writing &amp; Career Pathways
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                        Built to prepare students for serious careers and
                        genuine research opportunities. We teach how to read
                        literature critically, formulate testable questions,
                        structure methodology, and write defensible papers from
                        day one.
                      </p>
                    </div>
                    <div
                      data-cursor="Drafting Paper"
                      className="sm:col-span-4 mx-auto w-full max-w-[185px]"
                    >
                      <ManuscriptFigure theme="light" initialPlay />
                    </div>
                  </div>
                </div>

                {/* 04 / Competitive Division */}
                <div className="rounded-2xl bg-[#f5f5f3] p-5 sm:col-span-2">
                  <div className="text-[11px] text-neutral-500">
                    <ModularType variant="label" text="04 / Competitive Division" />
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-neutral-950">
                    International Hackathons, Science Fairs &amp; Conferences
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    We prepare and send student teams under the FALSCHEN &amp;
                    RESOR banner to international hackathons, global science
                    fairs, and research conferences — putting their work in
                    front of tough judges worldwide.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 7 (DARK): CAPABILITIES MATRIX + COMPLETE MULTI-LANE TECH STACK
 * (Math Plotter removed from here and relocated into Convergō in Selected Index)
 */
export function EngineeringLabSection() {
  const [hoveredCap, setHoveredCap] = useState<number>(0);

  return (
    <section
      id="engineering"
      className="section-dark relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="vignette-grid-dark pointer-events-none absolute inset-0"
      />
      <TopographicField variant="dark" seed={59} density={8} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-16 sm:mb-24">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="text-[12px] text-neutral-400">
                  <ModularType variant="label" text="Capabilities Matrix" />
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  <FoldText
                    text="Hardware & Design vs. Production & Code."
                    trigger="scroll"
                    splitBy="word"
                    stagger={0.04}
                    hoverRefold
                  />
                </h2>
              </div>

              <div className="flex self-start items-center gap-2 rounded-2xl bg-[#101012] px-3 py-2 sm:gap-4 sm:px-4 lg:self-auto">
                <DotClusterPillar activeIdx={hoveredCap} seed={1} />
                <DotClusterPillar activeIdx={hoveredCap} seed={2} />
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-[#101012] p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
                  <ModularType variant="label" text="01 // Physical & Design" />
                  <span className="font-mono text-xs">CAD · PCB · OPTICS</span>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {DESIGN_CAPABILITIES.map((cap, i) => (
                    <div
                      key={cap.title}
                      onMouseEnter={() => setHoveredCap(i)}
                      className="group py-4 transition-transform duration-200 hover:translate-x-1.5"
                    >
                      <div className="font-display text-lg font-semibold text-white">
                        {cap.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-3xl bg-[#101012] p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
                  <ModularType variant="label" text="02 // Production & Code" />
                  <span className="font-mono text-xs">FIRMWARE · AI · WEB</span>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {PRODUCTION_CAPABILITIES.map((cap, i) => (
                    <div
                      key={cap.title}
                      onMouseEnter={() => setHoveredCap(i + 4)}
                      className="group py-4 transition-transform duration-200 hover:translate-x-1.5"
                    >
                      <div className="font-display text-lg font-semibold text-white">
                        {cap.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.08}>
          <div className="space-y-8">
            <div className="text-[12px] text-neutral-400">
              <ModularType variant="label" text="Full Stack // Languages · AI · Robotics" />
            </div>

            <div className="relative space-y-2.5 overflow-hidden py-2">
              <Marquee pauseOnHover className="group/lane [--duration:46s] [--gap:0.75rem]">
                {CODE_AND_APP_STACK.map((item) => (
                  <StackPill key={item.name} item={item} />
                ))}
              </Marquee>

              <Marquee reverse pauseOnHover className="group/lane [--duration:52s] [--gap:0.75rem]">
                {AI_DATA_SYSTEMS_STACK.map((item) => (
                  <StackPill key={item.name} item={item} />
                ))}
              </Marquee>

              <Marquee pauseOnHover className="group/lane [--duration:38s] [--gap:0.75rem]">
                {ROBOTICS_ELECTRONICS_STACK.map((item) => (
                  <StackPill key={item.name} item={item} />
                ))}
              </Marquee>

              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#070708] to-transparent sm:w-24" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#070708] to-transparent sm:w-24" />
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-[#101012] py-4">
              <div className="mb-2.5 px-4 text-[11px] text-neutral-400 sm:px-6">
                <ModularType variant="label" text="Mechanics · CAD · Graphics & Visual" />
              </div>
              <Marquee reverse pauseOnHover className="group/lane [--duration:34s] [--gap:0.75rem]">
                {MECHANICS_DESIGN_STACK.map((item) => (
                  <StackPill key={item.name} item={item} inverted />
                ))}
              </Marquee>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#101012] to-transparent sm:w-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#101012] to-transparent sm:w-20" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
