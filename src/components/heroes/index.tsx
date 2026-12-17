import type { ComponentType } from "react";
import { Hero, type HeroVisualKind } from "@/components/sections/Hero";
import { HeroCinema } from "@/components/sections/HeroCinema";
import { HeroScroll } from "@/components/sections/HeroScroll";
import { HeroFilmScroll } from "./HeroFilmScroll";
import { HeroProof } from "./HeroProof";
import { HeroCardStudio } from "./HeroCardStudio";
import { HeroSwatch } from "./HeroSwatch";
import { HeroFlip } from "@/components/sections/HeroFlip";
import { HeroDesignPrint } from "@/components/sections/HeroDesignPrint";
import { HeroPressSheet } from "@/components/sections/HeroPressSheet";
import { HeroCarousel3D } from "@/components/sections/HeroCarousel3D";
import { HeroFlyThrough } from "@/components/sections/HeroFlyThrough";
import { HeroPress } from "@/components/sections/HeroPress";
import { HeroRoll } from "@/components/sections/HeroRoll";
import { HeroFold } from "@/components/sections/HeroFold";
import { HeroGift } from "@/components/sections/HeroGift";
import { HeroShowroom } from "./HeroShowroom";
import { HeroStamp } from "./HeroStamp";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { HeroBento } from "./HeroBento";
import { HeroBrochure } from "./HeroBrochure";
import { HeroFlipboard } from "./HeroFlipboard";
import { HeroHalftone } from "./HeroHalftone";
import { HeroInk } from "./HeroInk";
import { HeroLetterpress } from "./HeroLetterpress";
import { HeroRoller } from "./HeroRoller";
import { HeroCompare } from "./HeroCompare";
import { HeroDeck } from "./HeroDeck";
import { HeroMosaic } from "./HeroMosaic";
import { HeroProcess } from "./HeroProcess";
import { HeroQuote } from "./HeroQuote";
import { HeroStats } from "./HeroStats";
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
function scrollHero(visual: HeroVisualKind) {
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

function PremiumPhotoHero({ id }: HeroProps) {
  return (
    <HeroScroll>
      <Hero visual="photo3d" premium id={id} />
      <TrustHighlights tone="royal" />
    </HeroScroll>
  );
}

export const heroDesigns = {
  "flip-pad": {
    name: "Flip pad: a wall calendar whose printed sheets turn up and over (new)",
    description: "A wire-bound pad on the wall; each scroll flips the top sheet over the binding: visiting cards, calendars, packaging.",
    Component: HeroFlip,
  },
  gift: {
    name: "Print → Cut → Fold: a printed plant gift sleeve wraps up in 3D (new)",
    description: "The loader's printer feeds out a printed sleeve sheet; scroll to die-cut it, then fold it round a sapling with a red ribbon.",
    Component: HeroGift,
    includesHighlights: true,
  },
  fold: {
    name: "Print → Cut → Fold: a printed sheet becomes a real 3D box (new)",
    description: "The loader's printer slot feeds out a printed box sheet; scroll to die-cut it, then fold it into a 3D box.",
    Component: HeroFold,
  },
  roll: {
    name: "Off the roll: a printer close-up feeding out printed jobs (new)",
    description: "A large-format printer across the top; each scroll feeds the paper on by one printed job.",
    Component: HeroRoll,
  },
  press: {
    name: "Fresh off the press: a real printer prints each job (new)",
    description: "A real production printer on a royal-blue stage; each scroll is one print run, the next job slides out of the output tray.",
    Component: HeroPress,
  },
  "fly-through": {
    name: "Royal gallery fly-through: glide through golden rings to each group (new)",
    description: "Real products float in 3D depth inside golden rings; each scroll glides the camera forward to the next group.",
    Component: HeroFlyThrough,
  },
  "turntable-3d": {
    name: "3D turntable: nine real products on a rotating ring (new)",
    description: "Real printed products stand in a 3D ring on a glossy stage; each scroll turns the ring once to bring the next group forward.",
    Component: HeroCarousel3D,
  },
  "press-sheet": {
    name: "Press sheet: one huge word, the real product, an ink-roller wipe (new)",
    description: "A freshly printed sheet with crop marks and a colour bar; each scroll the ink roller sweeps once and prints the next job: cards, calendars, boxes.",
    Component: HeroPressSheet,
  },
  "design-print": {
    name: "Design → Printed: split screen, flat artwork to the real printed job (new)",
    description: "Left half a design canvas with the flat artwork, right half the real printed piece; three scrolls: visiting card, calendar, card box.",
    Component: HeroDesignPrint,
  },
  "premium-photo": {
    name: "Premium edition: Print · Gifts · Grow with framed real photos (new)",
    description: "The Print → Gifts → Grow photo hero in a grand sapphire edition: gold-foil headline, framed fine-art prints, gold numerals and rail, navy header.",
    Component: PremiumPhotoHero,
    includesHighlights: true,
  },
  swatch: {
    name: "Swatch book: a printer's colour guide (new)",
    description: "A colour swatch guide on cream paper fans open; visitors pick a colour and see a diary printed in it, then order on WhatsApp. One step per scroll.",
    Component: HeroSwatch,
  },
  stamp: {
    name: "Stamp & letterpress: stamp the paper, then press and foil it (new)",
    description: "Visitors stamp the PA Printers seal on a sheet of cotton paper in red, navy, teal or gold foil; scrolls bring down a letterpress platen and fill the pressed headline with gold foil.",
    Component: HeroStamp,
  },
  showroom: {
    name: "Showroom ring: spin through real work (new)",
    description: "PA Printers' real jobs on a 3D ring — drag or swipe to spin, tap a piece to open it and ask about it on WhatsApp. Each scroll turns the ring to a group.",
    Component: HeroShowroom,
  },
  "card-studio": {
    name: "Card studio: design your own visiting card (new)",
    description: "Visitors type their name and business, pick matte, gloss or gold foil, and watch a 3D card update live — then order it on WhatsApp. One step per scroll.",
    Component: HeroCardStudio,
  },
  proof: {
    name: "Proof sheet: four inks to one print (new)",
    description: "A real photo splits into its cyan, magenta, yellow and black plates, registers back into full colour, then lands as an approved proof — one step per scroll.",
    Component: HeroProof,
  },
  "film-scroll": {
    name: "Film scroll: ink to impression (new)",
    description: "A 10-second film fills the screen and plays chapter by chapter as you scroll: ink, press, delivered. Scrolling back rewinds it.",
    Component: HeroFilmScroll,
  },
  "scroll-photo": {
    name: "Scroll stages + 3D realistic photos (recommended)",
    description: "The 3D scroll hero rebuilt with realistic photographs: cards, then diaries & gifts, then a flat-lay collage of every print.",
    Component: scrollHero("photo3d"),
    includesHighlights: true,
  },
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
  quote: {
    name: "Quick quote",
    description: "Press film behind the headline and a 3-field quote card that opens WhatsApp with the message ready.",
    Component: HeroQuote,
  },
  deck: {
    name: "Card deck",
    description: "Real jobs stacked like a deck of cards that deals itself, with arrows to flip through.",
    Component: HeroDeck,
  },
  compare: {
    name: "Idea → print slider",
    description: "Drag a handle to turn a pencil sketch into the finished printed card.",
    Component: HeroCompare,
  },
  stats: {
    name: "Big numbers",
    description: "A giant outlined 2025 behind the headline, with stats that count up.",
    Component: HeroStats,
  },
  process: {
    name: "Four steps",
    description: "The whole ordering journey (message, proof, print, deliver) animating across the first screen.",
    Component: HeroProcess,
  },
  mosaic: {
    name: "Mosaic wall",
    description: "All three films and real jobs fill a tilted wall behind a frosted navy card.",
    Component: HeroMosaic,
  },
  letterpress: {
    name: "Letterpress",
    description: "Metal type blocks drop into a chase, press onto paper and lift away, leaving the inked word.",
    Component: HeroLetterpress,
  },
  roller: {
    name: "Off the roller",
    description: "Sheets feed out from under a press roller, printing as they appear: poster, cards, festival notice.",
    Component: HeroRoller,
  },
  ink: {
    name: "CMYK ink",
    description: "Cyan, magenta, yellow and black ink blobs drift, merge and overprint behind a giant headline.",
    Component: HeroInk,
  },
  halftone: {
    name: "Live halftone",
    description: "The press photo redrawn as halftone dots that swell and turn red around the pointer.",
    Component: HeroHalftone,
  },
  flipboard: {
    name: "Now printing board",
    description: "An airport-style split-flap board rolls through the jobs on the press.",
    Component: HeroFlipboard,
  },
  brochure: {
    name: "Tri-fold brochure",
    description: "A brochure unfolds in 3D to reveal Print · Gift · Grow, with a fold/unfold button.",
    Component: HeroBrochure,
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
