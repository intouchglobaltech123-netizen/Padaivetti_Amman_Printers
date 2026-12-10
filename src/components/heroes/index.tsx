import type { ComponentType } from "react";
import { Hero } from "@/components/sections/Hero";
import { HeroCinema } from "@/components/sections/HeroCinema";
import { HeroScroll } from "@/components/sections/HeroScroll";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { HeroBento } from "./HeroBento";
import { HeroDesk } from "./HeroDesk";
import { HeroDiagonal } from "./HeroDiagonal";
import { HeroFoil } from "./HeroFoil";
import { HeroMagazine } from "./HeroMagazine";
import { HeroMarquee } from "./HeroMarquee";
import { HeroOrbit } from "./HeroOrbit";
import { HeroSearch } from "./HeroSearch";

type HeroProps = { id?: string };

export type HeroDesign = {
  name: string;
  description: string;
  Component: ComponentType<HeroProps>;
  /** true when the design already shows the three highlights inside itself */
  includesHighlights?: boolean;
};

/** Pinned 3-stage scroll hero with a choice of visual */
function scrollHero(visual: "video" | "3d" | "diary") {
  function ScrollHero({ id }: HeroProps) {
    return (
      <HeroScroll>
        <Hero visual={visual} id={id} />
        <TrustHighlights />
      </HeroScroll>
    );
  }
  ScrollHero.displayName = `ScrollHero(${visual})`;
  return ScrollHero;
}

export const heroDesigns = {
  cinema: {
    name: "Cinematic video banner",
    description: "Three AI films rotate behind big headlines, with colour chips, progress bars and a quick-action bar.",
    Component: HeroCinema,
  },
  bento: {
    name: "Bento grid",
    description: "Headline, press film, stats and real work as tidy tiles.",
    Component: HeroBento,
  },
  magazine: {
    name: "Magazine cover",
    description: "Masthead, giant PRINT., two columns and a full-height cover photo.",
    Component: HeroMagazine,
  },
  diagonal: {
    name: "Diagonal collage",
    description: "Navy copy beside a slanted, slowly zooming collage of real jobs.",
    Component: HeroDiagonal,
  },
  marquee: {
    name: "Moving type",
    description: "Giant service names glide past a frosted centre card with the card film.",
    Component: HeroMarquee,
  },
  orbit: {
    name: "Product orbit",
    description: "The gift-box film in a circle with services orbiting around it.",
    Component: HeroOrbit,
  },
  desk: {
    name: "Desk of real work",
    description: "Taped photo prints of client work around a pinned note.",
    Component: HeroDesk,
  },
  search: {
    name: "What would you like printed today?",
    description: "A search box and service chips that jump straight to a pre-filled quote form.",
    Component: HeroSearch,
  },
  foil: {
    name: "Dark gold foil",
    description: "A moody film behind a shimmering gold-foil headline and proof corner marks.",
    Component: HeroFoil,
  },
  "scroll-video": {
    name: "Scroll stages + framed press film",
    description: "Pinned hero: Print → Gifts → Grow while scrolling, with the press film in a proof frame.",
    Component: scrollHero("video"),
    includesHighlights: true,
  },
  "scroll-3d": {
    name: "Scroll stages + 3D brand kit",
    description: "Pinned hero with a CSS 3D kit of cards, letterhead, diary, pen and keychain.",
    Component: scrollHero("3d"),
    includesHighlights: true,
  },
  "scroll-diary": {
    name: "Scroll stages + opening diary",
    description: "Pinned hero with the original 3D diary that turns its pages as you scroll.",
    Component: scrollHero("diary"),
    includesHighlights: true,
  },
} satisfies Record<string, HeroDesign>;

export type HeroId = keyof typeof heroDesigns;
