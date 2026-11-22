use this fucking cursor

An animated cursor component that allows you to customize both the cursor and cursor follow elements with smooth animations.

Made by Léo · Credits: imskyleen

Preview
Code
Move your mouse over the div

Designer

CursorProvider
global

enableCursor

enableCursorFollow


CursorFollow
side

bottom
sideOffset
15
align

end
alignOffset
5
Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/cursor
Usage

<CursorProvider>
  <Cursor />
  <CursorFollow>Designer</CursorFollow>
</CursorProvider>
API Reference
CursorProvider
Prop	Type	Default	Description
children	React.ReactNode	-	
The children of the CursorProvider
global?	boolean	false	
Whether the cursor is global
...props?	HTMLMotionProps<"div">	-	
The props of the CursorContainer
Cursor
Prop	Type	Default	Description
asChild?	boolean	false	
Change the default rendered element for the one passed as a child, merging their props and behavior.
...props?	HTMLMotionProps<"div">	-	
The props of the CursorContainer
CursorFollow
Prop	Type	Default	Description
asChild?	boolean	false	
Change the default rendered element for the one passed as a child, merging their props and behavior.
side?	CursorFollowSide	bottom	
The side of the CursorFollow
sideOffset?	number	15	
The side offset of the CursorFollow
align?	CursorFollowAlign	end	
The align of the CursorFollow
alignOffset?	number	5	
The align offset of the CursorFollow
transition?	SpringOptions	{ stiffness: 500, damping: 50, bounce: 0 }	
The transition of the CursorFollow
...props?	HTMLMotionProps<"div">	-	
The props of the CursorFollow
An animated cursor component that allows you to customize both the cursor and cursor follow elements with smooth animations.

Made by Léo · Credits: imskyleen

Preview
Code
Move your mouse over the div

Designer

CursorProvider
global

enableCursor

enableCursorFollow


CursorFollow
side

bottom
sideOffset
15
align

end
alignOffset
5
Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/cursor
Usage

<CursorProvider>
  <Cursor />
  <CursorFollow>Designer</CursorFollow>
</CursorProvider>
API Reference
CursorProvider
Prop	Type	Default	Description
children	React.ReactNode	-	
The children of the CursorProvider
global?	boolean	false	
Whether the cursor is global
...props?	HTMLMotionProps<"div">	-	
The props of the CursorContainer
Cursor
Prop	Type	Default	Description
asChild?	boolean	false	
Change the default rendered element for the one passed as a child, merging their props and behavior.
...props?	HTMLMotionProps<"div">	-	
The props of the CursorContainer
CursorFollow
Prop	Type	Default	Description
asChild?	boolean	false	
Change the default rendered element for the one passed as a child, merging their props and behavior.
side?	CursorFollowSide	bottom	
The side of the CursorFollow
sideOffset?	number	15	
The side offset of the CursorFollow
align?	CursorFollowAlign	end	
The align of the CursorFollow
alignOffset?	number	5	
The align offset of the CursorFollow
transition?	SpringOptions	{ stiffness: 500, damping: 50, bounce: 0 }	
The transition of the CursorFollow
...props?	HTMLMotionProps<"div">	-	
The props of the CursorFollow



import {
  Cursor,
  CursorFollow,
  CursorProvider,
  type CursorFollowProps,
} from "@/components/unlumen-ui/primitives/cursor";

interface CursorDemoProps {
  global?: boolean;
  enableCursor?: boolean;
  enableCursorFollow?: boolean;
  side?: CursorFollowProps["side"];
  sideOffset?: number;
  align?: CursorFollowProps["align"];
  alignOffset?: number;
}

export const CursorDemo = ({
  global = false,
  enableCursor = true,
  enableCursorFollow = true,
  side = "bottom",
  sideOffset = 15,
  align = "end",
  alignOffset = 5,
}: CursorDemoProps) => {
  return (
    <div
      key={String(global)}
      className="max-w-[400px] h-[400px] w-full bg-accent rounded-lg flex items-center justify-center"
    >
      <p className="font-medium italic text-muted-foreground">
        Move your mouse over the div
      </p>
      <CursorProvider global={global}>
        {enableCursor && <Cursor />}
        {enableCursorFollow && (
          <CursorFollow
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignOffset={alignOffset}
          >
            Designer
          </CursorFollow>
        )}
      </CursorProvider>
    </div>
  );
};




u can use this cuz engineering flex hehe

"use client";

import { MathGraph } from "@/components/unlumen-ui/primitives/math-graph";

interface MathGraphDemoProps {
  resolution: number;
  showGrid: boolean;
  showLabels: boolean;
  animated: boolean;
}

export const MathGraphDemo = ({
  resolution = 600,
  showGrid = true,
  showLabels = true,
  animated = true,
}: MathGraphDemoProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <MathGraph
        initialExpressions={["sin(x)", "cos(x)"]}
        resolution={resolution}
        showGrid={showGrid}
        showLabels={showLabels}
        animated={animated}
        className="w-full"
      />
    </div>
  );
};

Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/math-graph
Usage

import { MathGraph } from "@/components/unlumen-ui/components/effects/math-graph";

<MathGraph initialExpressions={["sin(x)", "cos(x)"]} />;
Supported syntax
The evaluator accepts standard JavaScript math syntax with a few convenience shorthands:

Input	Interpreted as
sin(x), cos(x), tan(x)	Trigonometric functions
sqrt(x), cbrt(x), abs(x)	Root and absolute value
log(x), log2(x), log10(x), exp(x)	Logarithmic / exponential
x^2	x**2 (caret shorthand)
PI, E	Math.PI, Math.E
floor, ceil, round, min, max, sign	Rounding and comparison
Interactions
Scroll inside the graph to zoom in/out around the cursor
Drag horizontally to pan the x-axis
Hover to see exact coordinates and per-curve values at the crosshair
+ function adds a second curve (up to 4 simultaneous expressions)
Preset buttons quickly load common functions
reset view restores the original x-range after panning/zooming
API Reference
MathGraph
Prop	Type	Default	Description
initialExpressions?	string[]	["sin(x)", "cos(x)"]	
Initial array of math expression strings (max 4).
xMin?	number	-2π	
Initial left boundary of the x-axis.
xMax?	number	2π	
Initial right boundary of the x-axis.
resolution?	number	600	
Number of sample points used to build each curve path.
showGrid?	boolean	true	
Whether to render the background grid lines.
showLabels?	boolean	true	
Whether to render tick labels on the axes.
animated?	boolean	true	
Whether new curves animate their path-drawing on mount.
className?	string	-	
Additional CSS classes applied to the root element.


use this for eh theme switch

"use client";

import { ThemeSwitch } from "@/components/unlumen-ui/primitives/theme-switch";

export const ThemeSwitchDemo = ({ iconSize = 16 }: { iconSize?: number }) => {
  return (
    <div className="flex items-center justify-center gap-4 p-8">
      <ThemeSwitch iconSize={iconSize} />
    </div>
  );
};


Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/theme-switch
Setup
This component requires next-themes. Wrap your app with ThemeProvider if you haven't already:


// app/layout.tsx
import { ThemeProvider } from "next-themes";

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
Usage

import { ThemeSwitch } from "@/components/unlumen-ui/theme-switch";

<ThemeSwitch />
View Transition
When the browser supports the View Transition API, clicking the button triggers a circular reveal animation originating from the click position. It falls back gracefully to an instant theme change on unsupported browsers.

Add these CSS variables to your global stylesheet to control the animation:


@keyframes theme-reveal {
  from {
    clip-path: circle(0% at var(--vt-x) var(--vt-y));
  }
  to {
    clip-path: circle(var(--vt-r) at var(--vt-x) var(--vt-y));
  }
}

::view-transition-new(root) {
  animation: theme-reveal 500ms ease-in-out;
}

::view-transition-old(root) {
  animation: none;
}
Props
Prop	Type	Default	Description
iconSize	number	16	Size of the sun / moon icon.
className	string	—	Extra classes on the button.



use this for my projects -card

Tilt Card


A card with 3D spring tilt, optional floating image, badge variants and a radial shine on hover. Built on top of the Tilt primitive.

Made by Léo

Preview
Code



demo-tilt-card.tsx

"use client";

import { TiltCard, type TiltCardProps } from "@/components/unlumen-ui/primitives/tilt-card";

type TiltCardDemoProps = Pick<TiltCardProps, "badgeVariant"> & {
  rotationFactor?: number;
};

export const TiltCardDemo = ({
  badgeVariant = "success",
  rotationFactor = 11,
}: TiltCardDemoProps) => {
  return (
    <div className="flex w-full flex-wrap gap-6 items-center justify-center p-10 max-w-xl">
      {/* Split badge + image */}
      <div className="w-full">
        <TiltCard
          title="Starter Kit"
          description="Everything you need to ship a modern SaaS product fast."
          price="Free"
          badgeLabel="Popular"
          badgeVariant={badgeVariant}
          imageSrc="https://images.unsplash.com/photo-1707978813846-dbf6c4dfbbe3?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          imageAlt="dashboard screenshot"
          href="#"
          tiltProps={{ rotationFactor }}
        />
      </div>

      {/* Price only badge + image */}
      <div className="w-full">
        <TiltCard
          title="Pro Template"
          description="Advanced features for power users and growing teams."
          price="$49"
          imageSrc="https://images.unsplash.com/photo-1759834857095-4e172a6d03f5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          imageAlt="analytics"
          href="#"
          tiltProps={{ rotationFactor }}
        />
      </div>

      {/* Split badge, warning, children */}
      <div className="w-full">
        <TiltCard
          title="Enterprise"
          description="SSO, audit logs, and dedicated infrastructure."
          price="$199"
          badgeLabel="Best value"
          badgeVariant="warning"
          href="#"
          tiltProps={{ rotationFactor }}
        >
          <ul className="text-xs text-muted-foreground space-y-1 mt-1">
            <li>✓ Unlimited seats</li>
            <li>✓ Priority support</li>
            <li>✓ Custom domain</li>
          </ul>
        </TiltCard>
      </div>
    </div>
  );
};
Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/tilt-card
Usage

import { TiltCard } from "@/components/unlumen-ui/tilt-card";

<TiltCard
  title="Starter Kit"
  description="Everything you need to ship fast."
  badge="Free"
  imageSrc="/preview.png"
  href="/templates/starter"
/>;
Custom children
Content passed as children is rendered below the description — useful for feature lists, CTAs, or meta info.


<TiltCard title="Pro" badge="$49" badgeVariant="warning">
  <ul className="text-sm text-muted-foreground space-y-1">
    <li>✓ Unlimited projects</li>
    <li>✓ Priority support</li>
  </ul>
</TiltCard>
Props
Prop	Type	Default	Description
title	string	—	Card heading
description	string	—	Subtitle text
badge	string	—	Badge label (omit to hide)
badgeVariant	"default" | "success" | "warning"	"default"	Badge colour scheme
imageSrc	string	—	Floating image URL
imageAlt	string	""	Alt text for the image
href	string	—	Wraps the card in an <a> tag
tiltProps	Omit<TiltProps, "children" | "className">	—	Props forwarded to the inner <Tilt>
className	string	—	Extra classes on the card surface


use this in my about where what i do what i use and etc

Tooltip Preview


Link tooltip that reveals a website preview card with title, description, image and favicon on hover.

Made by Léo

Preview
Code

demo-tooltip-preview.tsx

"use client";

import { TooltipPreview } from "@/components/unlumen-ui/primitives/tooltip-preview";

export const TooltipPreviewDemo = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-12 text-sm text-muted-foreground leading-relaxed max-w-sm text-center">
      <p>
        Built with{" "}
        <TooltipPreview
          href="https://nextjs.org"
          title="Next.js"
          description="The React framework for the web. Used by the largest companies, Next.js enables you to create high-quality web applications."
          image="https://nextjs.org/static/twitter-cards/home.jpg"
          favicon="https://nextjs.org/favicon.ico"
        >
          Next.js
        </TooltipPreview>{" "}
        and styled with{" "}
        <TooltipPreview
          href="https://tailwindcss.com"
          title="Tailwind CSS"
          description="A utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup."
          image="https://tailwindcss.com/opengraph-image.jpg"
          favicon="https://tailwindcss.com/favicons/favicon.ico"
        >
          Tailwind CSS
        </TooltipPreview>
        {". "}Animated with{" "}
        <TooltipPreview
          href="https://motion.dev"
          title="Motion"
          description="Motion is the only animation library with a hybrid engine, combining the power of JavaScript animations with the performance of native browser APIs."
          favicon="https://motion.dev/favicon.ico"
        >
          Motion
        </TooltipPreview>
        .
      </p>
    </div>
  );
};

// "use client";

// import { TooltipPreview } from "@/components/unlumen-ui/primitives/tooltip-preview";
// import Image from "next/image";

// export const TooltipPreviewDemo = () => {
//   const nextJs = "https://nextjs.org";
//   const tailwind = "https://tailwindcss.com";
//   const vercel = "https://vercel.com";

// const getFavicon = (url: string) =>
//   `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=128`;

//   console.log(getFavicon(nextJs), getFavicon(tailwind), getFavicon(vercel));

//   return (
//     <div className="flex max-w-sm flex-col items-center justify-center gap-6 p-12 text-center text-sm leading-relaxed text-muted-foreground">
//       <p>
//         Built with{" "}
//         <TooltipPreview
//           href={nextJs}
//           title="Next.js"
//           description="The React framework for the web. Used by the largest companies, Next.js enables you to create high-quality web applications."
//           image="https://nextjs.org/static/twitter-cards/home.jpg"
//           favicon={getFavicon(nextJs)}
//         >
//           Next.js
//         </TooltipPreview>{" "}
//         and styled with{" "}
//         <TooltipPreview
//           href={tailwind}
//           title="Tailwind CSS"
//           description="A utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup."
//           image="https://tailwindcss.com/opengraph-image.jpg"
//           favicon={getFavicon(tailwind)}
//         >
//           Tailwind CSS
//         </TooltipPreview>
//         {". "}Animated with{" "}
//         <TooltipPreview
//           href={vercel}
//           title="Vercel"
//           description="Vercel is a cloud hosting platform that helps developers build, deploy, and scale fast websites and web apps."
//           favicon={getFavicon(vercel)}
//         >
//           Vercel
//         </TooltipPreview>
//         .
//       </p>
//     </div>
//   );
// };
Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/tooltip-preview
Usage

import { TooltipPreview } from "@/components/unlumen-ui/tooltip-preview";

<TooltipPreview
  href="https://nextjs.org"
  title="Next.js"
  description="The React framework for the web."
  image="https://nextjs.org/static/twitter-cards/home.jpg"
  favicon="https://nextjs.org/favicon.ico"
>
  Next.js
</TooltipPreview>
Props
Prop	Type	Default	Description
href	string	—	The URL the link points to.
title	string	—	Site title shown in the preview card.
description	string	—	Optional description shown below the title.
image	string	—	Optional OG image URL shown at the top of the card.
favicon	string	—	Optional favicon URL. Falls back to first letter.
children	ReactNode	—	The link text content.
className	string	—	Extra classes on the anchor element.


use this for who iam like - tobotic enginer, or wtv all of the thing that ido as a role i am proffesional at

Scramble Text


Reveals text with a randomized character scramble/glitch effect. Perfect for status messages, dynamic content, or adding visual interest to text transitions.

Made by Léo

Preview
Code

demo-scramble-text.tsx

"use client";

import { useEffect, useRef, useState } from "react";

import {
  ScrambleText,
  ScrambleTextHandle,
} from "@/components/unlumen-ui/primitives/scramble-text";

const CHAOS_VERBS = [
  "Asking the rubber duck",
  "Flipping the table",
  "Yelling into the void",
  "Performing dark rituals",
  "Sacrificing a semicolon",
  "Consulting the Magic 8-Ball",
  "Rolling for initiative",
  "Blaming cosmic rays",
  "Summoning Cthulhu",
  "Dividing by zero",
  "Feeding the chaos monkey",
  "Releasing the kraken",
  "Rearranging deck chairs on the Titanic",
  "Poking the bear",
  "Opening Pandora's box",
  "Unplugging and plugging back in",
  "Smashing the keyboard",
  "Consulting the ouija board",
  "Generating random numbers by rolling dice",
  "Letting the intrusive thoughts win",
  "Stack-overflowing the stack overflow",
  "Applying percussive maintenance",
  "Crossing the streams",
  "Playing Russian roulette with git force push",
  "Turning the chaos up to eleven",
  "Invoking Murphy's Law",
  "Ignoring all the red flags",
  "Vibing with the segfault",
  "Tempting fate",
  "Gazing upon forbidden knowledge",
  "Questioning all life choices",
  "Embracing the entropy",
  "Hitting random buttons",
  "Trusting the process (blindly)",
  "Entering the danger zone",
];

export function ScrambleTextDemo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [key, setKey] = useState(0);
  const ref = useRef<ScrambleTextHandle>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CHAOS_VERBS.length);
      setKey((k) => k + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center py-12 px-4">
      <div className="text-center">
        <p className="text-xl font-mono  tracking-tight">
          <ScrambleText
            key={key}
            ref={ref}
            text={CHAOS_VERBS[currentIndex]}
            scrambledClassName="text-[#E07947]"
            scrambleSpeed={30}
          />
        </p>
      </div>
    </div>
  );
}
Overview
The Scramble Text component animates text by revealing characters one by one, with unrevealed characters displaying random glitches. It's ideal for loading states, status updates, code snippets, or any moment where you want text to have impact.

Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/scramble-text
Usage

import { ScrambleText } from "@/components/unlumen-ui/scramble-text";
Basic

<ScrambleText text="Hello, World." />
Custom styling

<ScrambleText text="Access granted." scrambledClassName="text-orange-500" />
Manual control

import { useRef } from "react";
import {
  ScrambleText,
  ScrambleTextHandle,
} from "@/components/unlumen-ui/scramble-text";

export function Example() {
  const ref = useRef<ScrambleTextHandle>(null);

  return (
    <>
      <ScrambleText ref={ref} text="Click to reveal" autoStart={false} />
      <button onClick={() => ref.current?.start()}>Start</button>
      <button onClick={() => ref.current?.reset()}>Reset</button>
    </>
  );
}
Auto-cycling through phrases

import { useEffect, useRef, useState } from "react";
import {
  ScrambleText,
  ScrambleTextHandle,
} from "@/components/unlumen-ui/scramble-text";

export function Example() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [key, setKey] = useState(0);
  const ref = useRef<ScrambleTextHandle>(null);
  const phrases = ["Loading...", "Processing...", "Done!"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
      setKey((k) => k + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrambleText
      key={key}
      ref={ref}
      text={phrases[currentIndex]}
      scrambleSpeed={30}
    />
  );
}
Props
Prop	Type	Default	Description
text	string	—	The final text to reveal.
scrambleSpeed	number	50	Interval in ms between each animation tick.
scrambledLetterCount	number	2	Number of scrambled characters shown ahead of revealed text.
characters	string	"abcdefghijklmnopqrstuvwxyz!@#…"	Pool of characters used for the scramble effect.
className	string	—	Class applied to the revealed portion of text.
scrambledClassName	string	—	Class applied to the scrambled (unrevealed) portion of text.
autoStart	boolean	true	Whether to start the animation automatically on mount.
delay	number	0	Delay in ms before autoStart fires.
onStart	() => void	—	Callback fired when the animation begins.
onComplete	() => void	—	Callback fired when the animation completes.
Methods
Method	Description
start()	Starts (or restarts) the scramble animation.
reset()	Stops the animation and clears the text.


good loooking but more coming text reaveal

Text Reveal


Scroll-driven word-by-word or character-by-character text reveal animation using Motion.

Made by Léo

Preview
Code




demo-text-reveal.tsx

"use client";

import { TextReveal } from "@/components/unlumen-ui/primitives/text-reveal";

interface TextRevealDemoProps {
  splitBy?: "words" | "characters";
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
}

export const TextRevealDemo = ({
  splitBy = "words",
  staggerDelay = 0.05,
  duration = 0.5,
  once = true,
}: TextRevealDemoProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-24 space-y-24">
      {/* Hero Section */}
      <div className="space-y-6">
        <TextReveal
          text="Blur-Driven Text Animation"
          as="h1"
          splitBy={splitBy}
          staggerDelay={staggerDelay}
          duration={duration}
          once={once}
          className="text-5xl md:text-6xl font-bold tracking-tight text-foreground"
        />

        <TextReveal
          text="Every word appears exactly when you need it — viewport-triggered, blur-based, zero configuration required."
          as="p"
          splitBy={splitBy}
          staggerDelay={staggerDelay}
          duration={duration}
          once={once}
          className="text-lg md:text-xl font-medium text-muted-foreground leading-relaxed"
        />
      </div>

      {/* Word by Word Section */}
      <div className="space-y-6">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Word by Word
        </h2>

        <TextReveal
          text="Elegant animations that reveal your message progressively. Each word fades in with a subtle blur-to-sharp transition as it enters the viewport. Perfect for engaging storytelling and creating compelling visual narratives."
          as="p"
          splitBy={splitBy}
          staggerDelay={staggerDelay}
          duration={duration}
          once={once}
          className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed"
        />
      </div>

      {/* Character by Character Section */}
      <div className="space-y-6">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Character by Character
        </h2>

        <TextReveal
          text="For maximum precision, animate character by character."
          as="p"
          splitBy={splitBy}
          staggerDelay={staggerDelay}
          duration={duration}
          once={once}
          className="text-xl md:text-2xl font-medium text-foreground leading-relaxed"
        />
      </div>

      {/* Large Quote */}
      <div className="space-y-6 pt-12 border-t border-border">
        <TextReveal
          text="The viewport-triggered animation feels natural and immersive, adapting perfectly to different screen sizes."
          as="h3"
          splitBy={splitBy}
          staggerDelay={staggerDelay}
          duration={duration}
          once={once}
          className="text-3xl md:text-4xl font-bold text-foreground leading-relaxed italic"
        />

        <p className="text-muted-foreground">— Design System Documentation</p>
      </div>
    </div>
  );
};

export default TextRevealDemo;
Installation
CLI
Manual
npm
pnpm
yarn
bun

npx shadcn@latest add @unlumen-ui/text-reveal
Usage

import { TextReveal } from "@/components/unlumen-ui/text-reveal";

<TextReveal text="Your text animates as you scroll" />;
Split Modes
Choose between word-by-word or character-by-character reveal animations.


{
  /* Word-by-word (default) */
}
<TextReveal text="This reveals word by word as you scroll" splitBy="words" />;

{
  /* Character-by-character */
}
<TextReveal text="This reveals character by character" splitBy="characters" />;
Custom Container
Use any HTML tag as the container element.


<TextReveal
  text="This is styled as a heading"
  as="h2"
  className="text-4xl font-bold"
/>
Threshold Control
Control how far into the viewport the reveal completes (0–1). Lower values reveal sooner.


{
  /* Reveals earlier when entering viewport */
}
<TextReveal text="Reveals at 50% into viewport" threshold={0.5} />;

{
  /* Reveals later (default is 0.85) */
}
<TextReveal text="Reveals at 85% into viewport" threshold={0.85} />;
Props
Prop	Type	Default	Description
text	string	—	The text to animate
as	HTML tag	"p"	Container element type
splitBy	"words" | "characters"	`"words"	Split animation mode
threshold	number (0–1)	0.85	Viewport position where reveal completes
className	string	—	Extra CSS classes for the container
since i want to keep it very minimal and between space.

use this as the dock. not nvaigation

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
dock-two.tsx
import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface DockProps {
  className?: string
  items: {
    icon: LucideIcon
    label: string
    onClick?: () => void
  }[]
}

interface DockIconButtonProps {
  icon: LucideIcon
  label: string
  onClick?: () => void
  className?: string
}

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-2, 2, -2],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const DockIconButton = React.forwardRef<HTMLButtonElement, DockIconButtonProps>(
  ({ icon: Icon, label, onClick, className }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={cn(
          "relative group p-3 rounded-lg",
          "hover:bg-secondary transition-colors",
          className
        )}
      >
        <Icon className="w-5 h-5 text-foreground" />
        <span className={cn(
          "absolute -top-8 left-1/2 -translate-x-1/2",
          "px-2 py-1 rounded text-xs",
          "bg-popover text-popover-foreground",
          "opacity-0 group-hover:opacity-100",
          "transition-opacity whitespace-nowrap pointer-events-none"
        )}>
          {label}
        </span>
      </motion.button>
    )
  }
)
DockIconButton.displayName = "DockIconButton"

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn("w-full h-64 flex items-center justify-center p-2", className)}>
        <div className="w-full max-w-4xl h-64 rounded-2xl flex items-center justify-center relative">
          <motion.div
            initial="initial"
            animate="animate"
            variants={floatingAnimation}
            className={cn(
              "flex items-center gap-1 p-2 rounded-2xl",
              "backdrop-blur-lg border shadow-lg",
              "bg-background/90 border-border",
              "hover:shadow-xl transition-shadow duration-300"
            )}
          >
            {items.map((item) => (
              <DockIconButton key={item.label} {...item} />
            ))}
          </motion.div>
        </div>
      </div>
    )
  }
)
Dock.displayName = "Dock"

export { Dock }

demo.tsx
import { Dock } from "@/components/ui/dock-two"
import {
  Home,
  Search,
  Music,
  Heart,
  Settings,
  Plus,
  User
} from "lucide-react"

function DockDemo() {
  const items = [
    { icon: Home, label: "Home" },
    { icon: Search, label: "Search" },
    { icon: Music, label: "Music" },
    { icon: Heart, label: "Favorites" },
    { icon: Plus, label: "Add New" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" }
  ]

  return <Dock items={items} />
}

export  { DockDemo } 
```

Install NPM dependencies:
```bash
lucide-react, framer-motion
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them

footer should be like this but in the dark way

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
pushpin-tear-footer.tsx
"use client"

import * as React from "react"

/**
 * Pushpin Tear Footer — a site footer made as a torn poster. An electric-blue
 * sheet carries the footer's chrome: back to top, socials, the KS monogram,
 * copy-email, a newsletter field, an availability line, a live local clock
 * and two link columns. Its bottom has been ripped away from a glossy
 * pushpin, and the brand is printed on the paper underneath with legal links,
 * the copyright and the handle.
 *
 * When it scrolls in, the chrome assembles, the pin drops and stabs, and the
 * sheet rips from the pin outwards: a jagged ridge with a white fibre rim and
 * curled flaps that cast shadows. Click the pin and it re-rips a new edge.
 *
 * No dependencies and nothing fetched: the tear, flaps, grain, pin and icons
 * are SVG and canvas built from numbers.
 */

// #region tear
export type Flap = { at: number; span: number; len: number; skew: number; dir: number; jag: number[] }
export type Tear = { ys: number[]; rim: number[]; lag: number[]; flaps: Flap[] }

export const RIDGE_N = 84
/** Off-screen start: the ridge begins below the bottom edge, so the sheet is whole. */
export const START = 1.06
export const FLAPS = 6

const clamp01 = (v: number) => (Number.isFinite(v) ? (v < 0 ? 0 : v > 1 ? 1 : v) : 0)

/** mulberry32 — small, seedable, the same tear for the same seed everywhere. */
export function rng(seed: number) {
  let a = (Number.isFinite(seed) ? Math.floor(seed) : 0) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Ridge x positions, shared by every seed so one tear can morph into another. */
export const XS: number[] = (() => {
  const r = rng(911)
  const out: number[] = []
  for (let i = 0; i < RIDGE_N; i++) {
    const u = i / (RIDGE_N - 1)
    const j = i > 0 && i < RIDGE_N - 1 ? (r() - 0.5) * (0.8 / RIDGE_N) : 0
    out.push(-0.02 + u * 1.04 + j)
  }
  return out
})()

/** The lowest the ridge may climb at x, so it never crosses the poster's content. */
export function ridgeFloor(x: number) {
  const d = Math.abs(x - 0.5)
  if (d < 0.13) return 0.39
  if (d < 0.25) return 0.43
  return 0.5
}

export function makeTear(seed: number, n = RIDGE_N): Tear {
  const r = rng(seed)
  const ph = [r() * 6.283, r() * 6.283, r() * 6.283]
  const ys: number[] = []
  const rim: number[] = []
  const lag: number[] = []
  for (let i = 0; i < n; i++) {
    const x = XS[Math.min(i, XS.length - 1)]
    const d = Math.min(1, Math.abs(x - 0.5) * 2)
    // a mountain: lowest under the pin, falling away to both edges
    const base = 0.43 + 0.3 * Math.pow(d, 1.35)
    const wander = (0.022 * Math.sin(x * 7 + ph[0]) + 0.016 * Math.sin(x * 13 + ph[1]) + 0.01 * Math.sin(x * 29 + ph[2])) * (0.45 + 0.55 * d)
    const spike = r() < 0.16 ? 2.3 : 1
    const jag = (r() - 0.5) * 0.022 * spike
    ys.push(Math.min(0.8, Math.max(ridgeFloor(x), base + wander + jag)))
    rim.push(1.2 + r() * 3.6)
    // rips from the pin outwards
    lag.push(Math.min(0.48, d * 0.4 + 0.04 + 0.03 * Math.sin(x * 23 + ph[1]) + r() * 0.012))
  }
  // Six flaps: the outer two big curls, two mid, two small ones curling back over the sheet.
  const slots = [0.05, 0.19, 0.33, 0.67, 0.81, 0.95]
  const up = r() < 0.5 ? [2, 4] : [1, 3]
  const flaps: Flap[] = slots.map((slot, k) => {
    const x = slot + (r() - 0.5) * 0.05
    const span = 3 + Math.floor(r() * 5)
    const at = Math.max(0, Math.min(n - 1 - span, Math.round(x * (n - 1))))
    const dir = up.includes(k) ? -1 : 1
    const outer = k === 0 || k === slots.length - 1
    const len = dir < 0 ? 0.022 + r() * 0.022 : outer ? 0.085 + r() * 0.04 : 0.045 + r() * 0.05
    return { at, span, len, skew: (r() - 0.5) * 1.1, dir, jag: [r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5] }
  })
  return { ys, rim, lag, flaps }
}

/** Ease out with a small overshoot: the paper rips a hair too far and settles. */
export function easeTear(t: number) {
  const x = clamp01(t)
  if (x === 0 || x === 1) return x
  const c1 = 0.9
  return 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

const easeInOut = (t: number) => {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

/** The ridge during the opening rip, `t` in 0..1. */
export function introYs(tear: Tear, t: number) {
  return tear.ys.map((y, i) => START + (y - START) * easeTear((t - tear.lag[i]) / 0.5))
}

/** The ridge while one tear re-rips into the next, `t` in 0..1. */
export function morphYs(from: number[], to: Tear, t: number) {
  return to.ys.map((y, i) => {
    const a = from[i] ?? y
    return a + (y - a) * easeInOut((t - to.lag[i] * 0.6) / 0.6)
  })
}

/** How far a flap has unfolded during the opening rip. */
export function flapOpen(tear: Tear, f: Flap, t: number) {
  return easeTear((t - tear.lag[f.at] - 0.18) / 0.32)
}

/** A flap: the ridge segment it hangs from, then two jagged free edges meeting at its tip. */
export function flapPoly(ys: number[], f: Flap, W: number, H: number, open: number) {
  const b = Math.min(ys.length - 1, f.at + f.span)
  const top: number[][] = []
  for (let k = f.at; k <= b; k++) top.push([XS[k] * W, ys[k] * H])
  const A = top[0]
  const B = top[top.length - 1]
  const mx = (A[0] + B[0]) / 2
  const my = (A[1] + B[1]) / 2
  const L = f.len * H * Math.max(0, open)
  const tip = [mx + f.skew * L, my + f.dir * L]
  const side = (P: number[], Q: number[], j0: number, j1: number) => {
    const dx = Q[0] - P[0]
    const dy = Q[1] - P[1]
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len
    const ny = dx / len
    return [
      [P[0] + dx / 3 + nx * j0 * 0.22 * L, P[1] + dy / 3 + ny * j0 * 0.22 * L],
      [P[0] + (dx * 2) / 3 + nx * j1 * 0.22 * L, P[1] + (dy * 2) / 3 + ny * j1 * 0.22 * L],
    ]
  }
  return [...top, ...side(B, tip, f.jag[0], f.jag[1]), tip, ...side(tip, A, f.jag[2], f.jag[3])]
}

const n1 = (v: number) => Math.round(v * 10) / 10

export function polyD(pts: number[][]) {
  return pts.length ? "M" + pts.map((p) => n1(p[0]) + " " + n1(p[1])).join("L") + "Z" : ""
}

/** The sheet: everything above the ridge, lifted by `off` pixels per point (the fibre rim). */
export function sheetD(ys: number[], W: number, H: number, off?: number[]) {
  let d = "M-20 -20L" + (W + 20) + " -20"
  for (let i = ys.length - 1; i >= 0; i--) d += "L" + n1(XS[i] * W) + " " + n1(ys[i] * H - (off ? off[i] : 0))
  return d + "Z"
}

/** Mix two #rrggbb colours. */
export function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => {
    const s = h.replace("#", "")
    const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0").slice(0, 6)
    return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) || 0)
  }
  const x = p(a)
  const y = p(b)
  const k = clamp01(t)
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join("")
}

// #endregion

export type IconName =
  | "github" | "21st" | "x" | "ig" | "linkedin" | "dribbble" | "chat" | "globe" | "mail" | "link" | "shield" | "doc"

export type TearLink = { label: string; href?: string }
export type IconLink = { icon: IconName; label: string; href?: string }
export type FooterColumn = { title: string; links: TearLink[]; cta?: TearLink }

export type PushpinTearFooterProps = {
  /** The wordmark printed on the paper. */
  brand?: string
  /** The full name in gradient over the wordmark. */
  name?: string
  /** Replaces the KS monogram at the top. */
  logo?: React.ReactNode
  logoHref?: string
  socials?: IconLink[]
  /** Copied by the envelope button; also the default "talk." link. */
  email?: string
  newsletter?: { label: string; placeholder?: string } | null
  /** One line about availability, under the newsletter. */
  status?: { label: string; href?: string } | null
  /** Small mark left of the newsletter. */
  mark?: string
  /** IANA zone for the live clock right of the newsletter. */
  timeZone?: string
  timeLabel?: string
  columns?: FooterColumn[]
  chat?: TearLink | null
  /** Two links either side of the wordmark. */
  sideLinks?: IconLink[]
  copyright?: string
  credit?: string
  handle?: TearLink
  sheet?: string
  paper?: string
  sheetInk?: string
  paperInk?: string
  seed?: number
  height?: number | string
  fontSans?: string
  onSubscribe?: (email: string) => void
  onRepin?: (seed: number) => void
  className?: string
}

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const

function Icon({ name }: { name: IconName | "chevL" | "copy" | "squiggle" | "arrow" | "check" }) {
  const svg = (children: React.ReactNode, filled?: boolean) => (
    <svg viewBox="0 0 24 24" className="tpf-ico" aria-hidden="true" {...(filled ? { fill: "currentColor" } : P)}>
      {children}
    </svg>
  )
  switch (name) {
    case "chevL": return svg(<path d="M14.5 5.5 8 12l6.5 6.5" />)
    case "arrow": return svg(<path d="M5 12h13M13 6.5 18.5 12 13 17.5" />)
    case "check": return svg(<path d="m5.5 12.5 4 4 9-9.5" />)
    case "copy": return svg(<><path d="M13.5 4.5H7A2.5 2.5 0 0 0 4.5 7v10A2.5 2.5 0 0 0 7 19.5h10a2.5 2.5 0 0 0 2.5-2.5v-6.5" /><circle cx="18.5" cy="5.5" r="2.3" /></>)
    case "squiggle": return svg(<path d="M3.5 15c1.8-3.2 3.6-3.2 5.4 0s3.6 3.2 5.4 0 3.6-3.2 5.4 0" />)
    case "github":
      return svg(<path fillRule="evenodd" d="M12 2.8a9.3 9.3 0 0 0-2.9 18.1c.5.1.6-.2.6-.5v-1.7c-2.6.6-3.1-1.1-3.1-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6.9.1 1.4 1 1.4 1 .8 1.4 2.2 1 2.7.8.1-.6.3-1 .6-1.2-2.1-.2-4.2-1-4.2-4.6 0-1 .4-1.8 1-2.5-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a8.8 8.8 0 0 1 4.6 0c1.8-1.2 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.5 0 3.6-2.2 4.4-4.2 4.6.3.3.6.8.6 1.6v2.4c0 .3.2.6.7.5A9.3 9.3 0 0 0 12 2.8z" />, true)
    case "21st":
      return svg(<><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><path d="M7.6 10.2a1.9 1.9 0 0 1 3.7.4c0 1.6-3.7 2.6-3.7 4.6h3.8M14.2 10.4l1.9-1.4v6.4" /></>)
    case "linkedin":
      return svg(<path fillRule="evenodd" d="M7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5zm.2 6.6v7h2.2v-7zm1.1-3.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm2.6 3.4v7h2.2v-3.7c0-1 .4-1.6 1.2-1.6s1.1.6 1.1 1.6v3.7h2.2v-4.3c0-2-1-2.9-2.5-2.9-.9 0-1.6.4-2 1v-.8z" />, true)
    case "doc": return svg(<><path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" /><path d="M14 3.5V8h4.5M8.8 12.5h6.4M8.8 16h4.2" /></>)
    case "chat":
      return svg(<path fillRule="evenodd" d="M12 3C7 3 3.2 6.6 3.2 11.2c0 2.5 1.1 4.6 2.9 6.1v3.4l3.2-1.8c.8.2 1.8.4 2.7.4 5 0 8.8-3.6 8.8-8.1S17 3 12 3zm-4 9.4a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" />, true)
    case "x": return svg(<path d="M5 4.5h3.6l10.4 15H15.4zM18.6 4.5 13.4 10.4M5.4 19.5l5.4-6.2" />)
    case "ig": return svg(<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17.1" cy="6.9" r=".6" fill="currentColor" /></>)
    case "dribbble": return svg(<><circle cx="12" cy="12" r="8.5" /><path d="M5.2 7c4.5 2 9.8 2 13 .7M3.6 13c5-1.6 10.4-.4 14 4.6M9 3.9c3 3.6 5.2 9.3 5.7 15.6" /></>)
    case "globe": return svg(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5S9.5 6.1 12 3.5z" /></>)
    case "mail": return svg(<><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4.5 7 7.5 6 7.5-6" /></>)
    case "link": return svg(<path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" />)
    case "shield":
      return svg(<path fillRule="evenodd" d="M6.5 2.5h11a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-11a4 4 0 0 1 4-4zM12 6.2 7.6 7.8v3.6c0 2.9 1.9 5.2 4.4 6.2 2.5-1 4.4-3.3 4.4-6.2V7.8zm-2 5.8 1.4 1.4 2.8-2.9" />, true)
  }
}

/** Twelve-bump verified seal with a check cut through it. */
function Seal() {
  let d = ""
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2
    const r = i % 2 ? 8.6 : 10
    d += (i ? "L" : "M") + (12 + Math.cos(a) * r).toFixed(2) + " " + (12 + Math.sin(a) * r).toFixed(2)
  }
  return (
    <svg viewBox="0 0 24 24" className="tpf-seal" aria-hidden="true">
      <path d={d + "Z"} fill="currentColor" strokeLinejoin="round" stroke="currentColor" strokeWidth="2.2" />
      <path d="m8.3 12.2 2.5 2.5 5-5.2" fill="none" stroke="var(--tpf-sheet)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** KS monogram: the K's upper arm ends in a pushpin head, the S is the tear. */
function KMark() {
  return (
    <svg viewBox="0 0 44 28" className="tpf-mark" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 4.5v19" />
      <path d="M5.5 15.2 15.6 6.4" />
      <path d="M10.4 11 17 23.5" />
      <path d="M37.5 6.6c-1.2-1.4-3-2.1-5-2.1-3 0-5 1.6-5 3.9 0 5.2 10.4 3.5 10.4 9.1 0 2.6-2.3 4.5-5.4 4.5-2.3 0-4.4-.9-5.7-2.5" />
      <circle cx="17" cy="5" r="3" fill="currentColor" stroke="none" className="tpf-mark-dot" />
    </svg>
  )
}

/** Live local time with a blinking colon; empty until mounted so SSR never mismatches. */
function Clock({ zone, label }: { zone: string; label: string }) {
  const [t, setT] = React.useState(["--", "--"])
  React.useEffect(() => {
    let f: Intl.DateTimeFormat
    try {
      f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone })
    } catch {
      f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    }
    const tick = () => setT(f.format(new Date()).split(":"))
    tick()
    const id = window.setInterval(tick, 10000)
    return () => clearInterval(id)
  }, [zone])
  return (
    <span className="tpf-clock">
      {label} {t[0]}
      <i aria-hidden="true">:</i>
      {t[1]}
    </span>
  )
}

/** The pushpin: glossy domed cap, waisted neck, flange, steel needle. Shaded from `base`. */
function Pin({ base, id }: { base: string; id: string }) {
  const hi = mixHex(base, "#ffffff", 0.62)
  const mid = base
  const lo = mixHex(base, "#000000", 0.42)
  const deep = mixHex(base, "#000000", 0.66)
  const t = { transition: "stop-color .7s ease" }
  const side = (gid: string) => (
    <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" style={{ ...t, stopColor: lo }} />
      <stop offset=".24" style={{ ...t, stopColor: mid }} />
      <stop offset=".4" style={{ ...t, stopColor: hi }} />
      <stop offset=".58" style={{ ...t, stopColor: mid }} />
      <stop offset="1" style={{ ...t, stopColor: deep }} />
    </linearGradient>
  )
  return (
    <svg viewBox="0 0 100 200" className="tpf-pin-svg" aria-hidden="true">
      <defs>
        {side(id + "s")}
        <radialGradient id={id + "t"} cx=".38" cy=".3" r=".8">
          <stop offset="0" style={{ ...t, stopColor: hi }} />
          <stop offset=".55" style={{ ...t, stopColor: mid }} />
          <stop offset="1" style={{ ...t, stopColor: lo }} />
        </radialGradient>
        <linearGradient id={id + "n"} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#5b616b" />
          <stop offset=".4" stopColor="#f4f5f7" />
          <stop offset=".7" stopColor="#a3a9b2" />
          <stop offset="1" stopColor="#4a4f57" />
        </linearGradient>
        <filter id={id + "b"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <path d="M48.3 112h3.4l-.7 76-1 4-1-4z" fill={"url(#" + id + "n)"} />
      <ellipse cx="50" cy="191.5" rx="3.2" ry="1.1" fill="#0b1a33" opacity=".35" />
      <path d="M28 103v6.5a22 7 0 0 0 44 0V103z" fill={"url(#" + id + "s)"} />
      <ellipse cx="50" cy="103" rx="22" ry="7" fill={"url(#" + id + "t)"} />
      <path d="M41.5 38c1.6 16 4.6 26 3 36-1.8 10-13 19-14.6 29h40.2c-1.6-10-12.8-19-14.6-29-1.6-10 1.4-20 3-36z" fill={"url(#" + id + "s)"} />
      <path d="M16 22v14a34 13 0 0 0 68 0V22z" fill={"url(#" + id + "s)"} />
      <ellipse cx="50" cy="22" rx="34" ry="13" fill={"url(#" + id + "t)"} />
      <ellipse cx="50" cy="22" rx="33" ry="12.3" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth=".8" />
      <ellipse cx="37" cy="17.5" rx="12" ry="4" fill="#fff" opacity=".7" filter={"url(#" + id + "b)"} />
      <path d="M22 38c4 4.5 9.5 6.4 15 7" stroke="#fff" strokeOpacity=".35" strokeWidth="2" fill="none" strokeLinecap="round" filter={"url(#" + id + "b)"} />
      <path d="M45 50c.8 8 1.6 14 .8 22" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof matchMedia === "undefined") return
    const mq = matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => setReduced(mq.matches)
    onMq()
    mq.addEventListener("change", onMq)
    return () => mq.removeEventListener("change", onMq)
  }, [])
  return reduced
}

const CSS =
  ".tpf{position:relative;overflow:hidden;container-type:size;min-height:620px;background:var(--tpf-sheet);color:var(--tpf-on-sheet);font-family:var(--tpf-sans);isolation:isolate;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;--ease:cubic-bezier(.22,1,.36,1);--fs:max(12px,1.85cqmin)}" +
  ".tpf *,.tpf *::before,.tpf *::after{box-sizing:border-box}" +
  ":where(.tpf) a{color:inherit;text-decoration:none}" +
  ":where(.tpf) button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer}" +
  ":where(.tpf) input{font:inherit;color:inherit;background:none;border:0;margin:0;outline:none}" +
  ":where(.tpf) :focus-visible{outline:1.5px solid currentColor;outline-offset:4px;border-radius:4px}" +
  ".tpf .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}" +
  ".tpf-stage{position:absolute;left:0;top:0;max-width:none;display:block;pointer-events:none;z-index:0}" +
  ".tpf.is-hit .tpf-sheet-g{animation:tpf-hit .32s cubic-bezier(.3,.7,.4,1)}" +
  ".tpf-sheet{fill:var(--tpf-sheet)}.tpf-paper{fill:var(--tpf-paper)}.tpf-rim{fill:var(--tpf-rim)}" +
  ".tpf-ico{width:1.35em;height:1.35em;display:block;max-width:none;flex:none}" +
  ".tpf-mark{width:3.6em;height:2.3em;display:block;max-width:none;overflow:visible}" +
  ".tpf-seal{width:100%;height:100%;display:block;max-width:none}" +
  ".tpf-z{position:absolute;z-index:2}" +
  ".tpf-ink{color:var(--tpf-on-paper)}" +
  // assembly: the sheet's chrome, then the paper's print (translate, so centring transforms survive)
  ".tpf-h{transition:opacity .7s var(--ease),translate .8s var(--ease),filter .7s var(--ease);transition-delay:calc(var(--i,0)*45ms)}" +
  ".tpf:not(.s1) .tpf-h{opacity:0;translate:0 10px;filter:blur(6px)}" +
  ".tpf-p{transition:opacity .8s var(--ease),translate .9s var(--ease),filter .8s var(--ease);transition-delay:calc(480ms + var(--i,0)*70ms)}" +
  ".tpf:not(.s3) .tpf-p{opacity:0;translate:0 18px;filter:blur(8px);transition-delay:0s}" +
  // top bar
  ".tpf-top{left:0;right:0;top:10.8%;transform:translateY(-50%);display:flex;align-items:center;justify-content:space-between;padding:0 11%;font-size:max(15px,2.6cqmin)}" +
  ".tpf-row{display:flex;align-items:center;gap:.55em}" +
  ".tpf-ib{display:grid;place-items:center;width:1.9em;height:1.9em;margin:-.3em;border-radius:50%;transition:transform .35s var(--ease),background-color .25s}" +
  ".tpf-ib:hover{transform:translateY(-2px);background:color-mix(in srgb,currentColor 14%,transparent)}" +
  ".tpf-ib:active{transform:scale(.9)}" +
  ".tpf-up .tpf-ico{transform:rotate(90deg)}" +
  ".tpf-logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;place-items:center}" +
  ".tpf-logo .tpf-mark path{stroke-dasharray:60;stroke-dashoffset:0;transition:stroke-dashoffset 1.3s var(--ease) .15s}" +
  ".tpf:not(.s1) .tpf-logo .tpf-mark path{stroke-dashoffset:60}" +
  ".tpf-mark-dot{transform-box:fill-box;transform-origin:50% 50%;transition:transform .6s cubic-bezier(.5,1.8,.4,1) .9s}" +
  ".tpf:not(.s1) .tpf-mark-dot{transform:scale(0)}" +
  ".tpf-logo:hover .tpf-mark-dot{animation:tpf-bob .7s var(--ease)}" +
  ".tpf-mail{display:flex;align-items:center;gap:.6em;font-size:var(--fs);letter-spacing:.01em;padding:.35em .2em;transition:transform .35s var(--ease)}" +
  ".tpf-mail:hover{transform:translateY(-2px)}" +
  ".tpf-mail span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--ease)}" +
  ".tpf-mail:hover span{background-size:100% 1px}" +
  ".tpf-mail .tpf-ico{width:1.5em;height:1.5em}" +
  ".tpf-toast{position:absolute;top:calc(100% + .5em);right:0;font-size:max(11px,1.6cqmin);letter-spacing:.04em;white-space:nowrap;padding:.35em .8em;border-radius:99px;background:var(--tpf-on-sheet);color:var(--tpf-sheet);opacity:0;transform:translateY(-4px);transition:opacity .25s,transform .35s var(--ease);pointer-events:none}" +
  ".tpf-toast.on{opacity:1;transform:none}" +
  // newsletter: a white pill whose submit is the blue knob from the poster's switches
  ".tpf-news{left:50%;top:15%;width:max-content;transform:translateX(-50%);display:grid;justify-items:center;gap:max(10px,1.6cqmin);font-size:var(--fs)}" +
  ".tpf-pill{position:relative;display:flex;align-items:center;width:max(260px,40cqmin);height:max(40px,5.6cqmin);padding:0 .35em 0 1.2em;border-radius:99px;background:var(--tpf-on-sheet);color:var(--tpf-sheet);transition:box-shadow .3s var(--ease)}" +
  ".tpf-pill:focus-within{box-shadow:0 0 0 3px color-mix(in srgb,var(--tpf-on-sheet) 35%,transparent)}" +
  ".tpf-pill input{flex:1;min-width:0;height:100%;font-size:max(13px,2cqmin);transition:opacity .3s}" +
  ".tpf-pill input::placeholder{color:currentColor;opacity:.55}" +
  ".tpf-knob{display:grid;place-items:center;flex:none;height:calc(100% - .6em);aspect-ratio:1;border-radius:50%;background:var(--tpf-sheet);color:var(--tpf-on-sheet);box-shadow:inset 0 0 0 .22em color-mix(in srgb,var(--tpf-on-sheet) 30%,var(--tpf-sheet));transition:transform .45s cubic-bezier(.5,1.7,.4,1)}" +
  ".tpf-knob:hover{transform:translateX(2px) scale(1.06)}" +
  ".tpf-knob .tpf-ico{width:52%;height:52%}" +
  ".tpf-pill[data-sent=true] input{opacity:0}" +
  ".tpf-sent{position:absolute;left:1.2em;right:3em;top:0;bottom:0;display:flex;align-items:center;gap:.4em;font-size:max(13px,2cqmin);pointer-events:none;opacity:0;transition:opacity .4s}" +
  ".tpf-pill[data-sent=true] .tpf-sent{opacity:1}" +
  ".tpf-flank{top:22.4%;transform:translate(-50%,-50%);font-size:var(--fs);letter-spacing:.04em;white-space:nowrap;text-transform:uppercase}" +
  ".tpf-clock{font-variant-numeric:tabular-nums}.tpf-clock i{font-style:normal;animation:tpf-blink 2s steps(1) infinite}" +
  ".tpf-status{left:50%;top:30.6%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.6em;font-size:max(14px,2.25cqmin);white-space:nowrap;letter-spacing:.01em}" +
  ".tpf-live{position:relative;width:.5em;height:.5em;border-radius:50%;background:currentColor}" +
  ".tpf-live::after{content:'';position:absolute;inset:0;border-radius:50%;border:1.5px solid currentColor;animation:tpf-ping 2.2s var(--ease) infinite}" +
  ".tpf a.tpf-status:hover span{text-decoration:underline;text-underline-offset:.2em}" +
  ".tpf-badge{left:50%;top:35.4%;transform:translate(-50%,-50%);width:max(15px,2.3cqmin);height:max(15px,2.3cqmin)}" +
  // link columns
  ".tpf-col{top:27.5%;display:grid;gap:max(5px,.9cqmin);font-size:var(--fs)}" +
  ".tpf-col.l{left:14%;justify-items:start}.tpf-col.r{right:14%;justify-items:end;text-align:right}" +
  ".tpf-col h3{all:unset;display:flex;align-items:center;gap:1em;margin-bottom:max(4px,.6cqmin);opacity:.75}" +
  ".tpf-col.r h3{flex-direction:row-reverse}" +
  ".tpf-col h3 .tpf-ico{width:1.1em;height:1.1em}" +
  ".tpf-col ul{all:unset;display:grid;gap:max(4px,.7cqmin);justify-items:inherit}" +
  ".tpf-col li{list-style:none}" +
  ".tpf-col li a{display:inline-block;transition:transform .35s var(--ease),opacity .25s}" +
  ".tpf-col.l li a:hover{transform:translateX(4px)}.tpf-col.r li a:hover{transform:translateX(-4px)}" +
  ".tpf-big{margin-top:max(6px,1cqmin);font-size:max(26px,4.6cqmin);letter-spacing:-.025em;line-height:1;text-decoration:underline;text-decoration-thickness:max(1.5px,.04em);text-underline-offset:.12em;transition:text-underline-offset .35s var(--ease)}" +
  ".tpf .tpf-big:hover{text-underline-offset:.22em}" +
  // pin
  ".tpf-pin{position:absolute;z-index:3;left:50%;top:64%;width:max(46px,9cqmin);height:max(92px,18cqmin);transform:translate(-50%,-100%);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}" +
  ".tpf-pin:focus-visible{outline-offset:6px}" +
  ".tpf-tilt{position:absolute;inset:0;transform-origin:50% 100%;transform:rotate(calc(5deg + var(--tilt,0deg)));transition:transform .7s var(--ease)}" +
  ".tpf-drop,.tpf-body{position:absolute;inset:0;transform-origin:50% 100%}" +
  ".tpf-body{transition:transform .32s var(--ease)}" +
  ".tpf-pin-svg{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;overflow:visible}" +
  ".tpf-shadow{position:absolute;right:50%;bottom:-.5%;width:150%;height:24%;transform-origin:100% 50%;transform:rotate(16deg);transition:transform .45s var(--ease),opacity .45s}" +
  ".tpf-shadow::before,.tpf-shadow::after{content:'';position:absolute;top:50%;border-radius:50%;transform:translateY(-50%)}" +
  ".tpf-shadow::before{right:0;width:100%;height:24%;background:linear-gradient(90deg,transparent,rgba(9,22,48,.26) 60%,rgba(9,22,48,.42));filter:blur(2px)}" +
  ".tpf-shadow::after{left:-6%;width:60%;height:100%;background:radial-gradient(closest-side,rgba(9,22,48,.22),transparent);filter:blur(3px)}" +
  ".tpf:not(.s2) .tpf-pin{opacity:0;pointer-events:none}" +
  ".tpf.s2 .tpf-drop{animation:tpf-drop .62s cubic-bezier(.5,0,.75,0) both}" +
  ".tpf.s2 .tpf-shadow{animation:tpf-shade .62s cubic-bezier(.5,0,.75,0) both}" +
  ".tpf-pin:hover .tpf-body{transform:translateY(-3%)}" +
  ".tpf-pin:hover .tpf-shadow{transform:rotate(16deg) translateX(-5%) scaleX(1.06)}" +
  ".tpf-pin[data-pin=lift] .tpf-body{transform:translateY(-22%) rotate(-10deg);transition-duration:.3s}" +
  ".tpf-pin[data-pin=lift] .tpf-shadow{transform:rotate(16deg) translateX(-26%) scale(1.25);opacity:.55}" +
  ".tpf-pin[data-pin=stab] .tpf-body{animation:tpf-stab .42s cubic-bezier(.55,0,.8,.2) both}" +
  // the paper's print
  ".tpf-brand{left:50%;top:67%;width:max-content;transform:translateX(-50%);display:grid;justify-items:stretch}" +
  ".tpf-brand-top{display:flex;align-items:center;justify-content:space-between;gap:1em;padding:0 .2em 0 .5em}" +
  ".tpf-eye{font-size:max(15px,2.6cqmin);letter-spacing:-.02em;background:linear-gradient(90deg,var(--tpf-on-paper),color-mix(in srgb,var(--tpf-on-paper) 35%,var(--tpf-paper)));-webkit-background-clip:text;background-clip:text;color:transparent}" +
  ".tpf-bub{display:inline-flex;align-items:center;gap:.5em;height:1.7em;padding:0 .55em;border-radius:99px;background:color-mix(in srgb,var(--tpf-on-paper) 11%,var(--tpf-paper));font-size:max(11px,1.6cqmin);overflow:hidden;transition:padding .45s var(--ease)}" +
  ".tpf-dots{display:flex;gap:.22em}" +
  ".tpf-dots i{width:.38em;height:.38em;border-radius:50%;background:color-mix(in srgb,var(--tpf-on-paper) 45%,var(--tpf-paper));animation:tpf-dot 1.2s ease-in-out infinite}" +
  ".tpf-dots i:nth-child(2){animation-delay:.15s}.tpf-dots i:nth-child(3){animation-delay:.3s}" +
  ".tpf-bub b{font-weight:500;max-width:0;opacity:0;white-space:nowrap;transition:max-width .5s var(--ease),opacity .3s}" +
  ".tpf-bub:hover,.tpf-bub:focus-visible{padding:0 .8em}" +
  ".tpf-bub:hover b,.tpf-bub:focus-visible b{max-width:8em;opacity:1}" +
  ".tpf-word{display:block;overflow:hidden;padding:0 .04em .14em;font-size:max(44px,min(12.4cqmin,16cqw));font-weight:500;letter-spacing:-.055em;line-height:.98;white-space:nowrap}" +
  ".tpf-word span{display:block;position:relative;transition:transform 1s var(--ease) .5s}" +
  ".tpf-word span::after{content:'';position:absolute;left:.02em;right:.04em;bottom:-.02em;height:max(2px,.045em);background:currentColor;transform-origin:0 50%;transition:transform .9s var(--ease) 1.05s,height .3s var(--ease)}" +
  ".tpf:not(.s3) .tpf-word span{transform:translateY(125%);transition-delay:0s}" +
  ".tpf:not(.s3) .tpf-word span::after{transform:scaleX(0);transition-delay:0s}" +
  ".tpf-word:hover span::after{height:max(4px,.075em)}" +
  ".tpf-side{top:76%;display:grid;justify-items:center;gap:max(10px,1.9cqmin);font-size:max(13px,2.1cqmin);transform:translateX(-50%)}" +
  ".tpf-side .tpf-ico{width:1.35em;height:1.35em;transition:transform .35s var(--ease)}" +
  ".tpf-side:hover .tpf-ico{transform:translateY(-2px) rotate(-8deg)}" +
  ".tpf-side span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--ease)}" +
  ".tpf-side:hover span{background-size:100% 1px}" +
  ".tpf-foot{left:0;right:0;bottom:5%;display:flex;align-items:center;justify-content:space-between;gap:1.5em;padding:0 15%;font-size:max(12px,1.85cqmin)}" +
  ".tpf-credit{position:absolute;left:50%;transform:translateX(-50%);font-size:max(10px,1.4cqmin);letter-spacing:.08em;text-transform:uppercase;opacity:.62;white-space:nowrap}" +
  ".tpf-handle:hover{text-decoration:underline;text-underline-offset:.2em}" +
  // phone column
  "@container (max-width: 620px){" +
  ".tpf-top{padding:0 7%}.tpf-flank,.tpf-mail span{display:none}" +
  ".tpf-news{top:16%}.tpf-pill{width:min(80cqw,320px)}" +
  ".tpf-status{top:29%}.tpf-badge{top:33%}" +
  ".tpf-col{top:36.5%}.tpf-col.l{left:7%}.tpf-col.r{right:7%}.tpf-col li:nth-child(n+3){display:none}" +
  ".tpf-side{top:86%}.tpf-side.l{left:14%!important}.tpf-side.r{left:86%!important}" +
  ".tpf-foot{padding:0 7%;bottom:3.5%}.tpf-credit{bottom:2.4em}" +
  "}" +
  "@keyframes tpf-hit{0%{transform:translateY(0)}30%{transform:translateY(2px)}60%{transform:translateY(-.5px)}100%{transform:translateY(0)}}" +
  "@keyframes tpf-drop{0%{transform:translateY(-62cqh) rotate(-28deg) scale(1.5);opacity:0}25%{opacity:1}80%{transform:translateY(0) rotate(3deg) scale(1)}90%{transform:scale(1.04,.95)}100%{transform:none;opacity:1}}" +
  "@keyframes tpf-shade{0%{transform:rotate(16deg) translateX(-60%) scale(2.4);opacity:0}80%{transform:rotate(16deg);opacity:1}100%{transform:rotate(16deg);opacity:1}}" +
  "@keyframes tpf-stab{0%{transform:translateY(-22%) rotate(-10deg)}70%{transform:translateY(1.5%) rotate(1deg)}100%{transform:none}}" +
  "@keyframes tpf-dot{0%,60%,100%{transform:translateY(0);opacity:.55}30%{transform:translateY(-2.5px);opacity:1}}" +
  "@keyframes tpf-bob{0%{transform:none}40%{transform:translateY(-3px) scale(1.15)}100%{transform:none}}" +
  "@keyframes tpf-blink{0%{opacity:1}50%{opacity:.25}}" +
  "@keyframes tpf-ping{0%{transform:scale(1);opacity:.9}80%,100%{transform:scale(2.6);opacity:0}}" +
  "@media (prefers-reduced-motion: reduce){.tpf *,.tpf *::before,.tpf *::after{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}}"

const ME = "kedhareswer"
const HOME = "https://21st.dev/@" + ME

const DEFAULT_SOCIALS: IconLink[] = [
  { icon: "github", label: "GitHub", href: "https://github.com/" + ME },
  { icon: "21st", label: "21st.dev", href: HOME },
]

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "index",
    links: [
      { label: "Components", href: HOME },
      { label: "Templates", href: HOME },
      { label: "Preloaders", href: HOME },
    ],
    cta: { label: "work.", href: HOME },
  },
  {
    title: "elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/" + ME },
      { label: "21st.dev", href: HOME },
      { label: "Source", href: "https://github.com/" + ME + "/21stdev-my-components" },
    ],
  },
]

const DEFAULT_SIDES: IconLink[] = [
  { icon: "shield", label: "privacy", href: "#" },
  { icon: "doc", label: "terms", href: "#" },
]

function A({ href, className, label, children, style }: { href?: string; className?: string; label?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  const onClick = (e: React.MouseEvent) => {
    if (!href || href === "#") e.preventDefault()
  }
  const out = !!href && /^https?:/.test(href)
  return (
    <a href={href || "#"} className={className} aria-label={label} title={label} onClick={onClick} style={style} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  )
}

export default function PushpinTearFooter({
  brand = "kedhar.",
  name = "kedhareswer",
  logo,
  logoHref = HOME,
  socials = DEFAULT_SOCIALS,
  email = "hello@example.com",
  newsletter = { label: "new components, once a month", placeholder: "your@email" },
  status = { label: "open for collaborations" },
  mark = "KS / 2026",
  timeZone = "Asia/Kolkata",
  timeLabel = "IST",
  columns = DEFAULT_COLUMNS,
  chat = { label: "say hi" },
  sideLinks = DEFAULT_SIDES,
  copyright = "© 2026 Kedhareswer",
  credit = "designed & built by hand",
  handle = { label: "@" + ME, href: HOME },
  sheet = "#1a7ff0",
  paper = "#f3f3f1",
  sheetInk = "#ffffff",
  paperInk,
  seed = 7,
  height = "100svh",
  fontSans = '"Helvetica Neue", Helvetica, Arial, system-ui, sans-serif',
  onSubscribe,
  onRepin,
  className = "",
}: PushpinTearFooterProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const rootRef = React.useRef<HTMLElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const sheetRef = React.useRef<SVGPathElement>(null)
  const rimRef = React.useRef<SVGPathElement>(null)
  const flapRefs = React.useRef<(SVGPathElement | null)[]>([])
  const gradRefs = React.useRef<(SVGLinearGradientElement | null)[]>([])
  const pinRef = React.useRef<HTMLButtonElement>(null)
  const timers = React.useRef<number[]>([])

  const still = useReducedMotion()
  const [stage, setStage] = React.useState(0)
  const [hit, setHit] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const [pin, setPin] = React.useState<"idle" | "lift" | "stab">("idle")
  const [sent, setSent] = React.useState(false)
  const [address, setAddress] = React.useState("")
  const [toast, setToast] = React.useState("")
  const [grain, setGrain] = React.useState("")

  const s = React.useRef({
    W: 0,
    H: 0,
    tear: makeTear(seed),
    prev: null as Tear | null,
    from: [] as number[],
    ys: [] as number[],
    mode: "wait" as "wait" | "intro" | "morph" | "rest",
    t0: 0,
    dur: 1,
    raf: 0,
    px: -1e4,
    py: -1e4,
    lift: new Array(FLAPS).fill(0) as number[],
    still: false,
    busy: false,
    seed,
  }).current
  s.still = still

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  // ---- drawing --------------------------------------------------------------
  const frame = React.useCallback((now: number) => {
    s.raf = 0
    const { W, H, tear } = s
    if (!W || !H) return
    let busy = false
    let ys: number[]
    const open = new Array(FLAPS).fill(1)
    const openOld = new Array(FLAPS).fill(0)
    if (s.mode === "wait") {
      ys = tear.ys.map(() => START)
      open.fill(0)
    } else if (s.mode === "intro") {
      const p = (now - s.t0) / s.dur
      ys = introYs(tear, Math.min(1, p))
      tear.flaps.forEach((f, k) => (open[k] = flapOpen(tear, f, Math.min(1, p))))
      if (p >= 1) s.mode = "rest"
      else busy = true
    } else if (s.mode === "morph") {
      const p = (now - s.t0) / s.dur
      ys = morphYs(s.from, tear, Math.min(1, p))
      open.fill(easeTear((p - 0.5) / 0.5))
      openOld.fill(1 - easeInOut(p / 0.35))
      if (p >= 1) s.mode = "rest"
      else busy = true
    } else ys = tear.ys
    s.ys = ys

    // flaps lift towards a nearby pointer
    tear.flaps.forEach((f, k) => {
      const b = Math.min(ys.length - 1, f.at + f.span)
      const mx = ((XS[f.at] + XS[b]) / 2) * W
      const my = ((ys[f.at] + ys[b]) / 2) * H
      const target = s.still ? 0 : clamp01(1 - Math.hypot(s.px - mx, s.py - my) / (0.2 * Math.max(W, 520)))
      s.lift[k] += (target - s.lift[k]) * 0.14
      if (Math.abs(target - s.lift[k]) > 0.003) busy = true
      open[k] *= 1 + 0.32 * s.lift[k]
    })

    sheetRef.current?.setAttribute("d", sheetD(ys, W, H, tear.rim))
    rimRef.current?.setAttribute("d", sheetD(ys, W, H))
    const draw = (k: number, f: Flap | undefined, o: number) => {
      const el = flapRefs.current[k]
      const g = gradRefs.current[k]
      if (!el || !g) return
      if (!f || o < 0.01) return el.setAttribute("d", "")
      const pts = flapPoly(ys, f, W, H, o)
      el.setAttribute("d", polyD(pts))
      const b = Math.min(ys.length - 1, f.at + f.span)
      const tip = pts[f.span + 3]
      g.setAttribute("x1", String(((XS[f.at] + XS[b]) / 2) * W))
      g.setAttribute("y1", String(((ys[f.at] + ys[b]) / 2) * H))
      g.setAttribute("x2", String(tip[0]))
      g.setAttribute("y2", String(tip[1]))
    }
    for (let k = 0; k < FLAPS; k++) {
      draw(k, tear.flaps[k], open[k])
      draw(FLAPS + k, s.prev?.flaps[k], openOld[k])
    }
    if (busy) s.raf = requestAnimationFrame(frame)
  }, [s])

  const kick = React.useCallback(() => {
    if (!s.raf && typeof requestAnimationFrame !== "undefined") s.raf = requestAnimationFrame(frame)
  }, [s, frame])

  // size
  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      s.W = el.clientWidth
      s.H = el.clientHeight
      const svg = svgRef.current
      if (svg) {
        svg.setAttribute("width", String(s.W))
        svg.setAttribute("height", String(s.H))
        svg.setAttribute("viewBox", "0 0 " + s.W + " " + s.H)
      }
      kick()
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [s, kick])

  // visibility
  React.useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === "undefined") return setVisible(true)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.22 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // grain tile, once
  React.useEffect(() => {
    const c = document.createElement("canvas")
    c.width = c.height = 160
    const g = c.getContext("2d")
    if (!g) return
    const img = g.createImageData(160, 160)
    const r = rng(42)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = r() < 0.5 ? 0 : 255
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = Math.floor(r() * 46)
    }
    g.putImageData(img, 0, 0)
    setGrain(c.toDataURL())
  }, [])

  // the opening: chrome, pin, rip
  React.useEffect(() => {
    if (!visible || stage > 0) return
    if (still) {
      setStage(3)
      s.mode = "rest"
      kick()
      return
    }
    setStage(1)
    later(() => setStage(2), 640)
    later(() => {
      setHit(true)
      setStage(3)
      s.mode = "intro"
      s.t0 = performance.now()
      s.dur = 1550
      kick()
    }, 1140)
    later(() => setHit(false), 1480)
  }, [visible, stage, still, s, kick])

  React.useEffect(() => () => {
    timers.current.forEach((id) => clearTimeout(id))
  }, [])

  // a new seed from outside re-tears in place
  React.useEffect(() => {
    if (seed === s.seed) return
    s.seed = seed
    s.prev = s.tear
    s.from = s.ys.length ? s.ys : s.tear.ys
    s.tear = makeTear(seed)
    if (s.mode !== "wait") {
      s.mode = still ? "rest" : "morph"
      s.t0 = performance.now()
      s.dur = 1100
    }
    kick()
  }, [seed, still, s, kick])

  // ---- actions ----------------------------------------------------------------
  const onPointerMove = (e: React.PointerEvent) => {
    const el = rootRef.current
    if (!el || s.still) return
    const r = el.getBoundingClientRect()
    s.px = e.clientX - r.left
    s.py = e.clientY - r.top
    const tilt = Math.max(-9, Math.min(9, (s.px / r.width - 0.5) * 18))
    pinRef.current?.style.setProperty("--tilt", tilt.toFixed(2) + "deg")
    kick()
  }
  const onPointerLeave = () => {
    s.px = s.py = -1e4
    pinRef.current?.style.setProperty("--tilt", "0deg")
    kick()
  }

  const repin = () => {
    if (s.busy || stage < 3) return
    const next = s.seed + 1
    const swap = () => {
      s.seed = next
      s.prev = s.tear
      s.from = s.ys.length ? s.ys : s.tear.ys
      s.tear = makeTear(next)
    }
    if (still) {
      swap()
      s.prev = null
      s.mode = "rest"
      kick()
      onRepin?.(next)
      return
    }
    s.busy = true
    setPin("lift")
    later(() => {
      swap()
      s.mode = "morph"
      s.t0 = performance.now()
      s.dur = 1150
      kick()
    }, 300)
    later(() => setPin("stab"), 1280)
    later(() => {
      setPin("idle")
      s.busy = false
      onRepin?.(next)
    }, 1720)
  }

  const flash = (msg: string) => {
    setToast(msg)
    later(() => setToast(""), 1600)
  }
  const copyEmail = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(email).then(() => flash("email copied"), () => flash(email))
    else flash(email)
  }
  const toTop = () => window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const v = address.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return flash("check that email")
    setSent(true)
    onSubscribe?.(v)
  }

  // ---- colours ----------------------------------------------------------------
  const pinBase = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(sheet) ? sheet : "#1a7ff0"
  // flaps are the back of the sheet: paper-white
  const flapBase = mixHex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(paper) ? paper : "#f3f3f1", "#ffffff", 0.35)
  const vars = {
    height: typeof height === "number" ? height + "px" : height,
    "--tpf-sheet": sheet,
    "--tpf-paper": paper,
    "--tpf-on-sheet": sheetInk,
    "--tpf-on-paper": paperInk ?? sheet,
    "--tpf-rim": mixHex(flapBase, "#ffffff", 0.6),
    "--tpf-sans": fontSans,
  } as React.CSSProperties

  const mailto = "mailto:" + email
  const cols = columns.slice(0, 2)
  const H = (i: number) => ({ "--i": i }) as React.CSSProperties

  const cls = ["tpf", stage >= 1 && "s1", stage >= 2 && "s2", stage >= 3 && "s3", hit && "is-hit", className].filter(Boolean).join(" ")

  return (
    <footer ref={rootRef} className={cls} style={vars} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <style>{CSS}</style>

      <svg ref={svgRef} className="tpf-stage" aria-hidden="true">
        <defs>
          <radialGradient id={uid + "v"} cx=".5" cy=".78" r=".75">
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#0d1c38" stopOpacity=".07" />
          </radialGradient>
          <linearGradient id={uid + "l"} x1="0" y1="0" x2=".35" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".13" />
            <stop offset=".55" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#001033" stopOpacity=".12" />
          </linearGradient>
          {grain && (
            <pattern id={uid + "g"} width="160" height="160" patternUnits="userSpaceOnUse">
              <image href={grain} width="160" height="160" />
            </pattern>
          )}
          <filter id={uid + "d"} x="-5%" y="-5%" width="110%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#0a1a3a" floodOpacity=".3" />
          </filter>
          <filter id={uid + "f"} x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="-2" dy="4" stdDeviation="4" floodColor="#0a1a3a" floodOpacity=".26" />
          </filter>
          {Array.from({ length: FLAPS * 2 }, (_, k) => (
            <linearGradient key={k} id={uid + "fg" + k} ref={(el) => { gradRefs.current[k] = el }} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor={mixHex(flapBase, "#1c2a44", 0.34)} />
              <stop offset=".5" stopColor={mixHex(flapBase, "#1c2a44", 0.08)} />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          ))}
          <path id={uid + "s"} ref={sheetRef} />
        </defs>
        <rect className="tpf-paper" width="100%" height="100%" />
        <rect width="100%" height="100%" fill={"url(#" + uid + "v)"} style={{ mixBlendMode: "multiply" }} />
        {grain && <rect width="100%" height="100%" fill={"url(#" + uid + "g)"} opacity=".32" />}
        <g className="tpf-sheet-g" filter={"url(#" + uid + "d)"}>
          <path ref={rimRef} className="tpf-rim" />
          <use href={"#" + uid + "s"} className="tpf-sheet" />
        </g>
        <use href={"#" + uid + "s"} fill={"url(#" + uid + "l)"} />
        {grain && <use href={"#" + uid + "s"} fill={"url(#" + uid + "g)"} opacity=".5" />}
        <g filter={"url(#" + uid + "f)"}>
          {Array.from({ length: FLAPS * 2 }, (_, k) => (
            <path key={k} ref={(el) => { flapRefs.current[k] = el }} fill={"url(#" + uid + "fg" + k + ")"} />
          ))}
        </g>
      </svg>

      {/* ---- on the sheet ---- */}
      <div className="tpf-z tpf-top">
        <div className="tpf-row tpf-h" style={H(0)}>
          <button type="button" className="tpf-ib tpf-up" onClick={toTop} aria-label="Back to top" title="Back to top">
            <Icon name="chevL" />
          </button>
          <span style={{ width: ".6em" }} />
          {socials.map((l, i) => (
            <A key={i} href={l.href} className="tpf-ib" label={l.label}>
              <Icon name={l.icon} />
            </A>
          ))}
        </div>
        <A href={logoHref} className="tpf-logo tpf-h" label={name + ", home"} style={H(1)}>
          {logo ?? <KMark />}
        </A>
        <div className="tpf-h" style={{ ...H(2), position: "relative" }}>
          <button type="button" className="tpf-mail" onClick={copyEmail} aria-label={"Copy " + email} title="Copy email">
            <span>{email}</span>
            <Icon name="copy" />
          </button>
          <span className={"tpf-toast" + (toast ? " on" : "")} role="status" aria-live="polite">
            {toast}
          </span>
        </div>
      </div>

      {newsletter && (
        <form className="tpf-z tpf-news tpf-h" style={H(3)} onSubmit={submit}>
          <label htmlFor={uid + "e"}>{newsletter.label}</label>
          <div className="tpf-pill" data-sent={sent}>
            <input
              id={uid + "e"}
              type="email"
              placeholder={newsletter.placeholder ?? "your@email"}
              autoComplete="email"
              value={address}
              disabled={sent}
              onChange={(e) => setAddress(e.target.value)}
            />
            <span className="tpf-sent" aria-live="polite">
              {sent ? <><Icon name="check" /> you're on the list</> : null}
            </span>
            <button type="submit" className="tpf-knob" aria-label="Subscribe" disabled={sent}>
              <Icon name={sent ? "check" : "arrow"} />
            </button>
          </div>
        </form>
      )}

      {mark && <span className="tpf-z tpf-flank tpf-h" style={{ ...H(4), left: "24%" }}>{mark}</span>}
      {timeZone && (
        <span className="tpf-z tpf-flank tpf-h" style={{ ...H(4), left: "76%" }} title={"Local time · " + timeZone}>
          <Clock zone={timeZone} label={timeLabel} />
        </span>
      )}

      {status && (
        <>
          <A href={status.href ?? mailto} className="tpf-z tpf-status tpf-h" style={H(5)}>
            <i className="tpf-live" aria-hidden="true" />
            <span>{status.label}</span>
          </A>
          <span className="tpf-z tpf-badge" aria-hidden="true">
            <span className="tpf-h" style={{ ...H(6), display: "block", width: "100%", height: "100%" }}>
              <Seal />
            </span>
          </span>
        </>
      )}

      {cols.map((c, i) => (
        <nav key={i} className={"tpf-z tpf-col tpf-h " + (i ? "r" : "l")} style={H(6 + i)} aria-label={c.title}>
          <h3>
            {c.title}
            <Icon name="squiggle" />
          </h3>
          <ul>
            {c.links.map((l, j) => (
              <li key={j}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
          {(() => {
            const cta = c.cta ?? (i ? { label: "talk.", href: mailto } : null)
            return cta ? <A href={cta.href} className="tpf-big">{cta.label}</A> : null
          })()}
        </nav>
      ))}

      {/* ---- the pin ---- */}
      <button ref={pinRef} type="button" className="tpf-pin" data-pin={pin} onClick={repin} aria-label="Re-pin: tear a new edge" title="Pull the pin">
        <span className="tpf-shadow" aria-hidden="true" />
        <span className="tpf-tilt">
          <span className="tpf-drop">
            <span className="tpf-body">
              <Pin base={pinBase} id={uid + "p"} />
            </span>
          </span>
        </span>
      </button>

      {/* ---- printed on the paper ---- */}
      <div className="tpf-z tpf-brand tpf-ink">
        <div className="tpf-brand-top tpf-p" style={H(0)}>
          <span className="tpf-eye">{name}</span>
          {chat && (
            <A href={chat.href ?? mailto} className="tpf-bub" label={chat.label}>
              <span className="tpf-dots" aria-hidden="true"><i /><i /><i /></span>
              <b>{chat.label}</b>
            </A>
          )}
        </div>
        <A href={logoHref} className="tpf-word" label={name}>
          <span>{brand}</span>
        </A>
      </div>

      {sideLinks.slice(0, 2).map((l, i) => (
        <A key={i} href={l.href} className={"tpf-z tpf-side tpf-ink tpf-p " + (i ? "r" : "l")} label={l.label} style={{ ...H(1 + i), left: i ? "71.5%" : "29.5%" }}>
          <span>{l.label}</span>
          <Icon name={l.icon} />
        </A>
      ))}

      <div className="tpf-z tpf-foot tpf-ink">
        <span className="tpf-p" style={H(3)}>{copyright}</span>
        {credit && <span className="tpf-credit tpf-p" style={H(4)}>{credit}</span>}
        <A href={handle.href} className="tpf-handle tpf-p" style={H(5)}>{handle.label}</A>
      </div>
    </footer>
  )
}


demo.tsx
"use client"

import PushpinTearFooter from "@/components/ui/pushpin-tear-footer"

// Re-branded: a print shop on vermilion stock, with its own copy and links.
export default function DemoEmber() {
  return (
    <div className="w-full bg-[#ff4a1c]">
      <PushpinTearFooter
        brand="ink."
        name="riso co."
        logoHref="#"
        logo={<span style={{ fontSize: "1.5em", fontWeight: 600, letterSpacing: "-0.03em" }}>ink.</span>}
        sheet="#ff4a1c"
        paper="#f1ede4"
        paperInk="#1b1712"
        seed={23}
        email="orders@example.com"
        newsletter={{ label: "new prints, every other friday", placeholder: "your@email" }}
        status={{ label: "taking print orders" }}
        mark="run 0412"
        timeZone="Europe/Berlin"
        timeLabel="BER"
        socials={[
          { icon: "ig", label: "Instagram", href: "#" },
          { icon: "x", label: "X", href: "#" },
        ]}
        columns={[
          {
            title: "shop",
            links: [{ label: "Zines", href: "#" }, { label: "Posters", href: "#" }, { label: "Paper", href: "#" }],
            cta: { label: "shop.", href: "#" },
          },
          {
            title: "studio",
            links: [{ label: "Stockists", href: "#" }, { label: "Wholesale", href: "#" }, { label: "Visit", href: "#" }],
            cta: { label: "order.", href: "mailto:orders@example.com" },
          },
        ]}
        sideLinks={[
          { icon: "globe", label: "shipping", href: "#" },
          { icon: "doc", label: "terms", href: "#" },
        ]}
        chat={{ label: "order" }}
        copyright="© 2026 ink. riso co."
        credit="printed in berlin"
        handle={{ label: "@ink.riso", href: "#" }}
      />
    </div>
  )
}

```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them


use this as footer

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
halftone-wordmark-footer.tsx
"use client"

// Halftone Wordmark Footer — a site footer whose wordmark is set enormous and
// cropped by the bottom edge, printed as a field of halftone dots. Each dot is
// sized by how much of the letter covers its cell, so the type keeps its edges
// at any scale. Move across it and the dots part around the pointer on springs,
// warming in colour as they are pushed off their place; click and a shock ring
// runs through the word. Above it sit the studio line, tracked link columns and
// a back-to-top, separated by a hairline, all over a fine print grain.
//
// One file, React only. A 2D canvas for the dots and the grain, real anchors
// for the links. Every rule in the scoped <style> is .hwf- prefixed and nothing
// is fetched: the faces come from the host page or the fallback stacks.

import * as React from "react"

export interface HalftonePalette {
  /** The footer background. */
  background: string
  /** The dots at rest, and the text. */
  ink: string
  /** The colour a dot warms toward as it is pushed off its place. */
  warm: string
}

export type HalftonePreset = "night" | "paper" | "ember" | "cobalt"

export interface FooterLink {
  label: string
  href?: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface HalftoneWordmarkFooterProps {
  /** The giant word printed in dots. Lowercase reads best. */
  wordmark?: string
  /** Top-left studio line. */
  label?: string
  /** The muted line under it. */
  meta?: string
  /** Link columns along the top. */
  columns?: FooterColumn[]
  /** Show the back-to-top link. It scrolls the window to 0. Defaults to true. */
  backToTop?: boolean
  /** Starting colours. Defaults to "night". */
  preset?: HalftonePreset
  /** Colour overrides, merged over the preset. */
  palette?: { background?: string; ink?: string; warm?: string }
  /** Distance between dot centres, in CSS px. Defaults to 6. */
  dotGap?: number
  /** How far the pointer pushes, in CSS px. Defaults to 80. */
  radius?: number
  /** How much of the word's cap height hangs below the bottom edge, 0–0.6. Defaults to 0.2. */
  crop?: number
  /** Print grain over everything, 0–1. Defaults to 0.5. */
  grain?: number
  /** Pointer and click response. Defaults to true. */
  interactive?: boolean
  /** Face for the wordmark. Heavy grotesks print best. */
  fontFamily?: string
  /** Weight of the wordmark. Defaults to 800. */
  fontWeight?: number
  /** Face for the small type. */
  monoFamily?: string
  /** Root height. A definite length, never a percentage. */
  height?: string
  /** Extra root class names. */
  className?: string
}

const PRESETS: { [K in HalftonePreset]: HalftonePalette } = {
  night: { background: "#0c0c0b", ink: "#e9e4da", warm: "#e9762b" },
  paper: { background: "#efebe3", ink: "#17150f", warm: "#c2361c" },
  ember: { background: "#160a06", ink: "#f2c48c", warm: "#ff5a1f" },
  cobalt: { background: "#0d1b4d", ink: "#dfe7ff", warm: "#ffcd3c" },
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: "Work", links: [{ label: "Index" }, { label: "Archive" }, { label: "Journal" }] },
  { title: "Studio", links: [{ label: "About" }, { label: "Process" }, { label: "Careers" }] },
  { title: "Contact", links: [{ label: "hello@halden.co" }, { label: "+47 22 00 41 00" }] },
]

const SANS_STACK = '"Inter Tight", "Inter Variable", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif'
const MONO_STACK = '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace'

// #region halftone
// Pure helpers, lifted out and executed by tests/halftone-wordmark-footer.test.mjs.

/** Hex → [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hwfHex(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

/** Dot radius for a cell coverage in [0, 1]: area-true, so tone stays even. */
export function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage
  return Math.sqrt(c) * gap * 0.56
}

/**
 * One step of a dot's spring back to home, plus the push from a pointer at
 * (px, py) within radius r. Returns [x, y, vx, vy]. Away from the pointer a
 * displaced dot always heads home and comes to rest.
 */
export function hwfStep(
  x: number, y: number, vx: number, vy: number,
  hx: number, hy: number, px: number, py: number, r: number,
) {
  const dx = x - px
  const dy = y - py
  const d2 = dx * dx + dy * dy
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001
    const f = (1 - d / r) * 2.6
    vx += (dx / d) * f
    vy += (dy / d) * f
  }
  vx = (vx + (hx - x) * 0.05) * 0.84
  vy = (vy + (hy - y) * 0.05) * 0.84
  return [x + vx, y + vy, vx, vy]
}

/** How warm a dot is drawn: 0 at home, 1 once it is `span` px or more away. */
export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy)
  return span > 0 ? Math.min(1, d / span) : 0
}

/** Font size that sets `measured` (width at 100px) to fill `width` exactly. */
export function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0
}
// #endregion

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.25fr) repeat(3, minmax(0, 1fr));
  gap: 24px; padding: clamp(22px, 3.4vw, 40px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase; line-height: 1.75;
}
.hwf-brand strong { display: block; font-weight: 500; }
.hwf-brand span { opacity: .45; }
.hwf-col h3 { margin: 0; font: inherit; opacity: .4; font-weight: 500; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up {
  color: inherit; text-decoration: none; opacity: .78; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: flex-end; align-items: center; gap: 16px;
  margin: clamp(18px, 2.6vw, 30px) clamp(20px, 3.4vw, 44px) 0; padding-top: 12px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 16%, transparent);
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase;
}
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 720px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 18px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-up { transition: none; }
}
`

export default function HalftoneWordmarkFooter({
  wordmark = "halden",
  label = "Halden Studio",
  meta = "©2026 · Oslo / Lisbon",
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = "night",
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = "560px",
  className = "",
}: HalftoneWordmarkFooterProps) {
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) }
  const rootRef = React.useRef(null as HTMLElement | null)
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  const opts = React.useRef({ colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark })
  opts.current = { colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark }
  const key = [wordmark, dotGap, crop, grain, fontFamily, fontWeight, colors.background, colors.ink, colors.warm].join("|")

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let px = -1e5
    let py = -1e5
    let raf = 0
    let visible = true
    let awake = true
    let ring = { x: 0, y: 0, t: -1 }
    // Flat arrays: x, y, vx, vy, hx, hy, r per dot.
    let dots = new Float32Array(0)
    let count = 0
    let grainTile = null as HTMLCanvasElement | null
    const ink = hwfHex(opts.current.colors.ink) || [233, 228, 218]
    const warm = hwfHex(opts.current.colors.warm) || [233, 118, 43]

    const layout = () => {
      const o = opts.current
      const rect = root.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      // Set the word once, at a size that fills the width, on a 1x mask.
      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = h
      const m = mask.getContext("2d", { willReadFrequently: true })
      if (!m) return
      const face = o.fontWeight + " 100px " + o.fontFamily
      m.font = face
      const word = o.wordmark || " "
      const fit = hwfFitSize(m.measureText(word).width, w * 1.02)
      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily
      const box = m.measureText(word)
      const cap = box.actualBoundingBoxAscent || fit * 0.72
      const c = Math.max(0, Math.min(0.6, o.crop))
      m.fillStyle = "#000"
      m.textBaseline = "alphabetic"
      m.fillText(word, (w - box.width) / 2, h + cap * c)
      const img = m.getImageData(0, 0, w, h).data

      const gap = Math.max(3, o.dotGap)
      const cols = Math.ceil(w / gap)
      const rows = Math.ceil(h / gap)
      const tmp = []
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          // Coverage: average alpha over a 3×3 sample of the cell.
          let sum = 0
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3))
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3))
              sum += img[(y * w + x) * 4 + 3]
            }
          }
          const cov = sum / (9 * 255)
          if (cov < 0.06) continue
          const hx = gx * gap + gap / 2
          const hy = gy * gap + gap / 2
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap))
        }
      }
      dots = new Float32Array(tmp)
      count = tmp.length / 7

      // A fixed tile of print grain, drawn once and laid over every frame.
      grainTile = document.createElement("canvas")
      grainTile.width = 256
      grainTile.height = 256
      const g = grainTile.getContext("2d")
      if (g) {
        const id = g.createImageData(256, 256)
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255
        }
        g.putImageData(id, 0, 0)
      }
      awake = true
    }

    const draw = (now: number) => {
      const o = opts.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = o.colors.background
      ctx.fillRect(0, 0, w, h)

      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t
      const ringR = ringAge * 0.9
      let moving = false
      for (let i = 0; i < count; i++) {
        const j = i * 7
        let x = dots[j]
        let y = dots[j + 1]
        let vx = dots[j + 2]
        let vy = dots[j + 3]
        const hx = dots[j + 4]
        const hy = dots[j + 5]
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x
            const dy = hy - ring.y
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26)
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900)
              vx += (dx / d) * f
              vy += (dy / d) * f
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r)
          x = s[0]
          y = s[1]
          vx = s[2]
          vy = s[3]
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true
          else {
            x = hx
            y = hy
            vx = 0
            vy = 0
          }
          dots[j] = x
          dots[j + 1] = y
          dots[j + 2] = vx
          dots[j + 3] = vy
        }
        const k = hwfWarmth(x, y, hx, hy, 28)
        ctx.fillStyle =
          k > 0.02
            ? "rgb(" +
              Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," +
              Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," +
              Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")"
            : o.colors.ink
        ctx.beginPath()
        ctx.arc(x, y, dots[j + 6], 0, 6.2832)
        ctx.fill()
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09
        ctx.globalCompositeOperation = "overlay"
        const pattern = ctx.createPattern(grainTile, "repeat")
        if (pattern) {
          ctx.fillStyle = pattern
          ctx.fillRect(0, 0, w, h)
        }
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
      }
      // Sleep once everything is home and nothing is pushing.
      awake = moving || ringAge < 900 || px > -1e4
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible) return
      draw(now)
      if (awake) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      awake = true
      if (!raf && visible) raf = requestAnimationFrame(loop)
    }

    const toLocal = (e: PointerEv) => {
      const b = canvas.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const onMove = (e: PointerEv) => {
      if (!opts.current.interactive) return
      const p = toLocal(e)
      px = p[0]
      py = p[1]
      wake()
    }
    const onLeave = () => {
      px = -1e5
      py = -1e5
      wake()
    }
    const onDown = (e: PointerEv) => {
      if (!opts.current.interactive || reduced) return
      if ((e.target as HTMLElement).closest("a,button")) return
      const p = toLocal(e)
      ring = { x: p[0], y: p[1], t: performance.now() }
      wake()
    }

    layout()
    draw(performance.now())
    wake()

    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown)
    const ro = new ResizeObserver(() => {
      layout()
      wake()
    })
    ro.observe(root)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) wake()
    })
    io.observe(root)
    // A web font that lands late re-sets the word in its real face.
    let alive = true
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return
        layout()
        wake()
      })
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [key])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={rootRef}
      className={"hwf-root " + className}
      style={
        {
          height,
          "--hwf-bg": colors.background,
          "--hwf-ink": colors.ink,
          "--hwf-mono": monoFamily,
        } as React.CSSProperties
      }
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>
      <div className="hwf-top">
        <div className="hwf-brand">
          <strong>{label}</strong>
          <span>{meta}</span>
        </div>
        {columns.map((col) => (
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href || "#"}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="hwf-rule">
        {backToTop ? (
          <button type="button" className="hwf-up" onClick={toTop}>
            Back to top ↑
          </button>
        ) : null}
      </div>
    </footer>
  )
}

type PointerEv = PointerEvent


demo.tsx
"use client"

import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer"

export default function Demo() {
  // w-full matters: 21st centres demos in a flex wrapper, and a flex item
  // left at width:auto shrinks the canvas to 0px wide.
  return (
    <div className="w-full">
      <HalftoneWordmarkFooter />
    </div>
  )
}

```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them

but its fizzcodding not halden

Keyboard Demo With Preview

Preview

Code

@aceternity/keyboard-with-preview-demo


Copy prompt
"use client";
import React from "react";
import { Keyboard } from "@/components/ui/keyboard";
 
export function KeyboardWithPreviewDemo() {
  return (
    <div className="flex min-h-96 w-full items-center justify-center py-10 md:min-h-180">
      <Keyboard enableSound showPreview />
    </div>
  );
}
Props
Prop	Type	Default	Description
className	string	-	Additional CSS classes for the container
enableSound	boolean	false	Enable keyboard sound effects on key press
showPreview	boolean	false	Show keystroke preview animation above keyboard
Notes
Sound requires /sounds/sound.ogg file in the public folder
Event listeners only active when keyboard is visible in viewport
Responsive scaling: 0.8x (mobile) → 2x (xl screens)
card
background
gradient
special
call to action

use this keyboard for my multi role section (not fully allowed discussion is still for should i use this)

use this to visualize my most highlighted projects section aka lifespheres logo

Preview

Code

@aceternity/ascii-art-demo


Copy prompt
"use client";
import { AsciiArt } from "@/components/ui/ascii-art";
 
export function AsciiArtDemo() {
  return (
    <AsciiArt
      src="https://assets.aceternity.com/avatars/manu.webp"
      resolution={100}
      color="var(--color-neutral-500)"
      animationStyle="fade"
      animationDuration={1.5}
      animateOnView={false}
      className="mx-auto aspect-square w-full max-w-lg bg-neutral-950"
    />
  );
}
Installation
CLI
Manual
Run the following command
npx shadcn@latest add @aceternity/ascii-art

use this wehn welcoming user to portfolio

Encrypted Text
A text component that reveals the text gradually, gibberish effect.


Preview

Code

@aceternity/encrypted-text-demo-2


Copy prompt
import { EncryptedText } from "@/components/ui/encrypted-text";
import React from "react";
 
export function EncryptedTextDemoSecond() {
  return (
    <p className="mx-auto max-w-lg py-10 text-left">
      <EncryptedText
        text="Welcome to the Matrix, Neo."
        encryptedClassName="text-neutral-500"
        revealedClassName="dark:text-white text-black"
        revealDelayMs={50}
      />
    </p>
  );
}
Installation
CLI
Manual
Run the following command
npx shadcn@latest add @aceternity/encrypted-text
Example

Preview

Code

@aceternity/encrypted-text-demo


Copy prompt
You are not your job, you're not how much money you have in the bank. You are not the car you drive. You're not the contents of your wallet. You are not your fucking khakis. All singing, all dancing crap of the world.

Props
Encrypted Text Props
Prop	Type	Default	Description	Required
text	string	-	The text to be encrypted and revealed.	Yes
className	string	-	Additional CSS classes to apply to the component.	No
revealDelayMs	number	50	Time in milliseconds between revealing each subsequent real character.	No
charset	string	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?"	Custom character set to use for the gibberish effect.	No
flipDelayMs	number	50	Time in milliseconds between gibberish flips for unrevealed characters.	No
encryptedClassName	string	-	CSS class for styling the encrypted/scrambled characters.	No
revealedClassName	string	-


this one as our nav dock

Floating Dock
A floating dock mac os style component, acts as a navigation bar.


Preview

Code

@aceternity/floating-dock-demo


Copy prompt
import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandX,
  IconExchange,
  IconHome,
  IconNewSection,
  IconTerminal2,
} from "@tabler/icons-react";
 
export function FloatingDockDemo() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
 
    {
      title: "Products",
      icon: (
        <IconTerminal2 className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
    {
      title: "Components",
      icon: (
        <IconNewSection className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
    {
      title: "Aceternity UI",
      icon: (
        <img
          src="https://assets.aceternity.com/logo-dark.png"
          width={20}
          height={20}
          alt="Aceternity Logo"
        />
      ),
      href: "#",
    },
    {
      title: "Changelog",
      icon: (
        <IconExchange className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
 
    {
      title: "Twitter",
      icon: (
        <IconBrandX className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },
  ];
  return (
    <div className="flex items-center justify-center h-[35rem] w-full">
      <FloatingDock
        mobileClassName="translate-y-20" // only for demo, remove for production
        items={links}
      />
    </div>
  );
}
Installation
CLI
Manual
Run the following command
npx shadcn@latest add @aceternity/floating-dock
Props
Floating Dock
Prop Name	Type	Description
items	{ title: string; icon: React.ReactNode; href: string }[]	Array of items to display in the dock.
desktopClassName	string	Optional class name for the desktop dock.
mobileClassName	string	Optional class name for the mobile dock.
Floating Dock Mobile
Prop Name	Type	Description
items	{ title: string; icon: React.ReactNode; href: string }[]	Array of items to display in the mobile dock.
className	string	Optional class name for the mobile dock.
Floating Dock Desktop
Prop Name	Type	Description
items	{ title: string; icon: React.ReactNode; href: string }[]	Array of items to display in the desktop dock.
className	string	Optional class name for the desktop dock.
IconContainer Component
Prop Name	Type	Description
mouseX	MotionValue	Motion value for the mouse X position.
title	string	Title of the item.
icon	React.ReactNode	Icon to display for the item.
href	string	URL to navigate to when the item is clicked.
This component is inspired by floating dock on menu on Rauno's website and it's implementation on Build UI.


use marquees for presenting tech stack dunno 

Marquee
Copy Page

Previous
Next
An infinite scrolling component that can be used to display text, images, or videos.

Preview
Code
























components/ui/marquee-demo.tsx
Copy
import { cn } from "@/lib/utils"
import { Marquee } from "@/registry/magicui/marquee"
const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
  },
]
const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)
const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}
export function MarqueeDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  )
}
Installation
CLI
Manual
pnpm
npm
yarn
bun
npx shadcn@latest add @magicui/marquee
Copy
Examples
Vertical
Preview
Code
Open in


Jack
@jack

I've never seen anything like this before. It's amazing. I love it.

Jack
@jack

I've never seen anything like this before. It's amazing. I love it.

Jack
@jack

I've never seen anything like this before. It's amazing. I love it.

Jack
@jack

I've never seen anything like this before. It's amazing. I love it.

Jill
@jill

I don't know what to say. I'm speechless. This is amazing.

John
@john

I'm at a loss for words. This is amazing. I love it.

Jill
@jill

I don't know what to say. I'm speechless. This is amazing.

John
@john

I'm at a loss for words. This is amazing. I love it.

Jill
@jill

I don't know what to say. I'm speechless. This is amazing.

John
@john

I'm at a loss for words. This is amazing. I love it.

Jill
@jill

I don't know what to say. I'm speechless. This is amazing.

John
@john

I'm at a loss for words. This is amazing. I love it.
3D
Preview
Code
























components/ui/marquee-3d.tsx
Copy
import { cn } from "@/lib/utils"
import { Marquee } from "@/registry/magicui/marquee"
const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
]
const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)
const thirdRow = reviews.slice(0, reviews.length / 2)
const fourthRow = reviews.slice(reviews.length / 2)
const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-fit cursor-pointer overflow-hidden rounded-xl border p-4 sm:w-36",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}
export function Marquee3D() {
  return (
    <div className="relative flex h-96 w-full flex-row items-center justify-center gap-4 overflow-hidden [perspective:300px]">
      <div
        className="flex flex-row items-center gap-4"
        style={{
          transform:
            "translateX(-100px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
        }}
      >
        <Marquee pauseOnHover vertical className="[--duration:20s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:20s]" vertical>
          {secondRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:20s]" vertical>
          {thirdRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee pauseOnHover className="[--duration:20s]" vertical>
          {fourthRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
      </div>
      <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b"></div>
      <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  )
}
Usage
Copy
import { Marquee } from "@/components/ui/marquee"
Copy
<Marquee>
  <span>Next.js</span>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind CSS</span>
</Marquee>
Props
Prop	Type	Default	Description
className	string	-	The class name to apply to the component.
reverse	boolean	false	Whether or not to reverse the direction of the marquee.
pauseOnHover	boolean	false	Whether or not to pause the marquee when the user hovers over the component.
vertical	boolean	false	Whether or not to display the marquee vertically.
children	node	-	The content to display in the marquee.
repeat	number	4	The number of times to repeat the content.


W cursor

mooth Cursor
Copy Page

Previous
Next
A customizable, physics-based smooth cursor animation component for React applications.

Preview
Code
components/ui/smooth-cursor-demo.tsx
Copy
import { SmoothCursor } from "@/registry/magicui/smooth-cursor"
export function SmoothCursorDemo() {
  return (
    <>
      <span className="hidden md:block">Move your mouse around</span>
      <span className="block md:hidden">
        SmoothCursor is disabled on touch devices
      </span>
      <SmoothCursor />
    </>
  )
}
Features
🎯 Smooth physics-based cursor animations
🔄 Rotation effects based on movement direction
⚡ Performance optimized with RAF
🎨 Fully customizable cursor design
📦 Lightweight and easy to implement
Installation
CLI
Manual
pnpm
npm
yarn
bun
npx shadcn@latest add @magicui/smooth-cursor
Copy
Usage
Copy
import { SmoothCursor } from "@/components/ui/smooth-cursor"
Copy
<SmoothCursor />
Hiding Default Browser Cursor
To prevent the default browser cursor from overlapping with the custom cursor, add the following CSS globally:

Copy
* {
  cursor: none !important;
}
Optional: Keep text cursor for inputs
Copy
input,
textarea,
select {
  cursor: text !important;
}
💡 If you're using Tailwind CSS, you can add cursor-none to your layout wrapper:

Copy
<div className="cursor-none">
  <SmoothCursor />
  {/* your app */}
</div>
Props
Prop	Type	Default	Description
cursor	React.ReactNode	<DefaultCursorSVG />	Custom cursor component to replace the default cursor
springConfig	SpringConfig	See below	Configuration object for the spring animation behavior
SpringConfig Type
Copy
interface SpringConfig {
  damping: number // Controls how quickly the animation settles
  stiffness: number // Controls the spring stiffness
  mass: number // Controls the virtual mass of the animated object
  restDelta: number // Controls the threshold at which animation is considered complete
}
Default Spring Configuration
Copy
const defaultSpringConfig = {
  damping: 45,
  stiffness: 400,
  mass: 1,
  restDelta: 0.001,
}
Browser Support
Compatible with all modern browsers that support:

requestAnimationFrame
CSS transforms
Pointer events
Hover-capable fine pointers (mouse or trackpad)
Touch-first devices are ignored automatically to prevent the custom cursor from appearing after taps.

Accessibility
When using this component, consider that:

Users navigating via keyboard will not see the custom cursor
You may want to provide alternative visual cues for interactive elements
Some users may have motion sensitivity, so consider providing a way to disable the animation
Credits
Credit to @Code_Parth for the original concept and implementation


very important

Text Highlighter
Copy Page

Previous
Next
A text highlighter that mimics the effect of a human-drawn marker stroke.

Preview
Code

components/ui/highlighter-demo.tsx
Copy
import { Highlighter } from "@/registry/magicui/highlighter"
export function HighlighterDemo() {
  return (
    <div className="text-center">
      <p className="leading-relaxed">
        The{" "}
        <Highlighter action="underline" color="#FF9800">
          Magic UI Highlighter
        </Highlighter>{" "}
        makes important{" "}
        <Highlighter action="highlight" color="#87CEFA">
          text stand out
        </Highlighter>{" "}
        effortlessly.
      </p>
    </div>
  )
}
Installation
CLI
Manual
pnpm
npm
yarn
bun
npx shadcn@latest add @magicui/highlighter
Copy
Usage
Copy
import { Highlighter } from "@/components/ui/highlighter"
Copy
<p>
  The{" "}
  <Highlighter action="underline" color="#FF9800">
    Magic UI Highlighter
  </Highlighter>{" "}
  makes important{" "}
  <Highlighter action="highlight" color="#87CEFA">
    text stand out
  </Highlighter>{" "}
  effortlessly.
</p>
Props
Here's the updated props table with units specified for the numerical values:

Prop	Type	Default	Description
children	React.ReactNode	Required	The content to be highlighted/annotated.
color	string	"#ffd1dc"	The color of the highlight.
action	"highlight" | "circle" | "box" | "bracket" | "crossed-off" | "strike-through" | "underline"	"highlight"	The type of annotation effect to apply.
strokeWidth	number	1.5px	The width of the annotation stroke.
animationDuration	number	600ms	Duration of the animation in milliseconds.
iterations	number	2	Number of times to draw the annotation (adds a sketchy effect when > 1).
padding	number	2px	Padding between the element and the annotation.
multiline	boolean	true	Whether to annotate across multiple lines or treat content as a single line.
isView	boolean	false	Controls whether the animation starts only when the element enters viewport.


Text 3D Flip
Copy Page

Previous
Next
A text effect that flips each letter in 3D with a staggered animation on hover.

Preview
Code

components/ui/text-3d-flip-demo.tsx
Copy
import Text3DFlip from "@/registry/magicui/text-3d-flip"
export function Text3DFlipDemo() {
  return (
    <Text3DFlip
      className="bg-background font-serif text-2xl sm:text-5xl md:text-[56px]"
      textClassName="bg-background text-foreground"
      flipTextClassName="bg-background text-foreground"
      rotateDirection="top"
      staggerDuration={0.03}
      staggerFrom="first"
      transition={{ type: "spring", damping: 25, stiffness: 160 }}
    >
      Stay hungry, stay foolish
    </Text3DFlip>
  )
}
Installation
CLI
Manual
pnpm
npm
yarn
bun
npx shadcn@latest add @magicui/text-3d-flip
Copy
Usage
Copy
import Text3DFlip from "@/components/ui/text-3d-flip"
Copy
<Text3DFlip
  className="bg-background"
  textClassName="bg-background text-foreground"
  flipTextClassName="bg-background text-foreground"
  rotateDirection="top"
>
  Stay hungry, stay foolish
</Text3DFlip>


