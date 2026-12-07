import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Branches,
  Cabinet,
  Dish,
  Format,
  Hub,
  Loupe,
  Patch,
  Phone,
  Plot,
  Rebuild,
  Relay,
  Riffle,
  Router,
  Sieve,
  Stack,
  Terminal,
  Terrain,
  Turntable,
} from "@lucasmarkes/hairline/react";
import { Keyboard, type RoleKeyBinding } from "@/components/ui/keyboard";
import { FZMonolithFigure } from "@/components/ui/fz-monolith-figure";
import { CodebaseFigure, GearsFigure } from "@/components/ui/role-hairline-figures";
import FoldText from "@/components/ui/FoldText";
import { Reveal } from "@/components/ui/reveal";
import { TopographicField } from "@/components/ui/topographic-field";
import { ModularType } from "@/components/ui/modular-type";

export interface AZRoleEntry {
  key: string;
  title: string;
  detail: string;
  disabled?: boolean;
}

// A–Z role mapping (S: Software Engineer, M: Mechanical Engineer, X disabled)
export const AZ_ROLES: AZRoleEntry[] = [
  {
    key: "a",
    title: "Artificial Intelligence Engineer",
    detail: "trimodal emotion AI shipped",
  },
  {
    key: "b",
    title: "Backend Developer",
    detail: "FastAPI, Firebase, MQTT live",
  },
  {
    key: "c",
    title: "Competitive Programmer",
    detail: "Codeforces Expert rating earned",
  },
  {
    key: "d",
    title: "Data Systems Engineer",
    detail: "sensor-to-dispenser pipelines fully built",
  },
  {
    key: "e",
    title: "Electrical Engineer",
    detail: "servo drivers, encoders wired",
  },
  {
    key: "f",
    title: "Firmware Engineer",
    detail: "ESP32 wearable, fourteen sensors coded",
  },
  {
    key: "g",
    title: "Graphic Designer",
    detail: "brand systems, vector geometry & editorial visual craft",
  },
  {
    key: "h",
    title: "Hardware Engineer",
    detail: "Lidar, suspension, full rover",
  },
  {
    key: "i",
    title: "Internet of Things Engineer",
    detail: "MQTT, Firebase automation shipped",
  },
  {
    key: "j",
    title: "DISABLED",
    detail: "Disabled slot",
    disabled: true,
  },
  {
    key: "k",
    title: "Kernel Developer",
    detail: "low-level scheduling, deterministic execution & memory control",
  },
  {
    key: "l",
    title: "Large Language Model Developer",
    detail: "structured judge-pillar pitch decks",
  },
  {
    key: "m",
    title: "Mechanical Engineer",
    detail: "Onshape carousel, rover suspension & fillets solved",
  },
  {
    key: "n",
    title: "Network Engineer",
    detail: "ultra-wideband, SLAM comms integrated",
  },
  {
    key: "o",
    title: "Optics Engineer",
    detail: "Mach-Zehnder interferometer, real testing",
  },
  {
    key: "p",
    title: "Physics Researcher",
    detail: "experimental interferometry, kinematics & wave modeling",
  },
  {
    key: "q",
    title: "Quality Assurance Engineer",
    detail: "dispense state machine tested thoroughly",
  },
  {
    key: "r",
    title: "Robotics Engineer",
    detail: "autonomous locomotion, ROS 2 navigation & mechatronic control",
  },
  {
    key: "s",
    title: "Software Engineer",
    detail: "full-stack systems, FastAPI pipelines & production code shipped",
  },
  {
    key: "t",
    title: "Team Founder & President",
    detail: "Founder and President of FALSCHEN & RESOR",
  },
  {
    key: "u",
    title: "User Interface Developer",
    detail: "Multiple Web Made",
  },
  {
    key: "v",
    title: "Disabled",
    detail: "Disabled slot",
    disabled: true,
  },
  {
    key: "w",
    title: "Disabled",
    detail: "Disabled slot",
    disabled: true,
  },
  {
    key: "x",
    title: "Disabled",
    detail: "Disabled slot",
    disabled: true,
  },
  {
    key: "y",
    title: "Youth Mentor",
    detail: "robotics and coding mentor, MentorMind",
  },
  {
    key: "z",
    title: "DISABLE",
    detail: "Disabled slot",
    disabled: true,
  },
];

const ROLE_BINDINGS: RoleKeyBinding[] = AZ_ROLES.map((r) => ({
  key: r.key,
  title: r.title,
  detail: r.detail,
  disabled: r.disabled,
}));

export function MultiRoleSection() {
  const [activeKey, setActiveKey] = useState<string>("r");
  const [readout, setReadout] = useState<string>("rest");

  const activeRole =
    AZ_ROLES.find((r) => r.key === activeKey && !r.disabled) ??
    AZ_ROLES.find((r) => r.key === "r")!;

  const handleKeyTrigger = (k: string) => {
    const found = AZ_ROLES.find((r) => r.key === k.toLowerCase());
    if (found && !found.disabled) {
      setActiveKey(found.key);
      setReadout("rest");
    }
  };

  const renderIsometricSketch = (key: string) => {
    const props = {
      theme: "dark" as const,
      play: true,
      intensity: 0.65,
      onRead: (t: string) => setReadout(t),
      className: "w-full",
    };

    switch (key) {
      case "a":
        return <Hub {...props} />;
      case "b":
        return <Cabinet {...props} />;
      case "c":
        return <Format {...props} />;
      case "d":
        return <Plot {...props} />;
      case "e":
        return <Patch {...props} />;
      case "f":
        return <Phone {...props} />;
      case "g":
        return <FZMonolithFigure initialPlay onRead={(t) => setReadout(t)} />;
      case "h":
        return <Turntable {...props} />;
      case "i":
        return <Router {...props} />;
      case "k":
        return <Stack {...props} />;
      case "l":
        return <Terminal {...props} />;
      case "m":
        return <GearsFigure initialPlay onRead={(t) => setReadout(t)} />;
      case "n":
        return <Relay {...props} />;
      case "o":
        return <Loupe {...props} />;
      case "p":
        return <Terrain {...props} />;
      case "q":
        return <Sieve {...props} />;
      case "r":
        return <Dish {...props} />;
      case "s":
        return <CodebaseFigure initialPlay onRead={(t) => setReadout(t)} />;
      case "t":
        return <Branches {...props} />;
      case "u":
        return <Riffle {...props} />;
      case "y":
        return <Rebuild {...props} />;
      default:
        return <Dish {...props} />;
    }
  };

  return (
    <section
      id="disciplines"
      className="section-dark relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="vignette-grid-dark pointer-events-none absolute inset-0"
      />
      <TopographicField variant="dark" seed={71} density={7} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="text-[12px] text-neutral-400">
                <ModularType variant="label" text="A - Z Engineering Index" />
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                <FoldText
                  text="Every role backed by shipped work."
                  trigger="scroll"
                  splitBy="word"
                  stagger={0.045}
                  hoverRefold
                />
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-400">
              Click any key on the board or type{" "}
              <span className="font-mono text-white">A – Z</span> on your physical
              keyboard. Disabled slots (J, V, W, X, Z) stay locked rather than forcing
              filler titles.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col gap-6">
            <Keyboard
              enableSound
              showPreview
              activeRoleKey={activeRole.key}
              roleBindings={ROLE_BINDINGS}
              onKeyTrigger={handleKeyTrigger}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-[#101012] p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white font-mono text-sm font-bold uppercase text-black">
                    {activeRole.key}
                  </span>
                  <span className="font-mono text-xs text-neutral-500">
                    Key [{activeRole.key.toUpperCase()}] · Proof of Work
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeRole.title}
                </h3>

                <p className="mt-2 font-mono text-sm text-neutral-300">
                  {activeRole.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-5">
            <div
              data-cursor="Interactive sketch"
              className="flex flex-col justify-between rounded-2xl bg-[#101012] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-400">
                <span className="uppercase text-white">
                  {activeRole.key.toUpperCase()} · {activeRole.title}
                </span>
                <span className="tabular-nums text-neutral-500">{readout}</span>
              </div>

              <div className="my-4 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRole.key}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24 }}
                    className="w-full max-w-[400px]"
                  >
                    {renderIsometricSketch(activeRole.key)}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500">
                <span>Move pointer across drawing</span>
                <span>2:1 Isometric</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
