import s from "./GrandBackdrop.module.css";

/**
 * The grand royal-sapphire backdrop used behind the hero: jewel-blue glow,
 * gold light rays, an engraved gold rosette, a warm spotlight and gold dust.
 * Place it as the first child of a hero that is position: relative,
 * isolation: isolate and overflow: hidden.
 */
const ring = (n: number, rx: number, ry: number, step: number) =>
  Array.from({ length: n }, (_, i) => `<ellipse rx='${rx}' ry='${ry}' transform='rotate(${i * step})'/>`).join("");
const ROSETTE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-300 -300 600 600' width='1200' height='1200'>` +
    `<g fill='none' stroke='rgb(214,180,92)' stroke-width='.7'>` +
    `<g stroke-opacity='.42'>${ring(36, 282, 118, 5)}${ring(30, 168, 64, 6)}</g>` +
    `<g stroke-opacity='.6'><circle r='296'/><circle r='290'/></g></g></svg>`,
)}")`;

/** gold damask brocade: an ogee lattice with a small flower in every cell */
const DAMASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 160' width='120' height='160'>` +
    `<g fill='none' stroke='rgb(230,200,119)' stroke-width='1.1'>` +
    `<path d='M60 0C138 26 138 54 60 80C-18 106 -18 134 60 160'/>` +
    `<path d='M60 0C-18 26 -18 54 60 80C138 106 138 134 60 160'/>` +
    `<g transform='translate(60 40)'><ellipse rx='4' ry='11'/><ellipse rx='11' ry='4'/><circle r='2.2' fill='rgb(230,200,119)'/>` +
    `<path d='M0 -22C6 -16 6 -14 0 -12C-6 -14 -6 -16 0 -22ZM0 22C6 16 6 14 0 12C-6 14 -6 16 0 22Z'/></g>` +
    `<g transform='translate(60 120)'><path d='M0 -9L7 0L0 9L-7 0Z'/><circle r='1.6' fill='rgb(230,200,119)'/></g>` +
    `<g transform='translate(0 120)'><ellipse rx='4' ry='11'/><ellipse rx='11' ry='4'/></g>` +
    `<g transform='translate(120 120)'><ellipse rx='4' ry='11'/><ellipse rx='11' ry='4'/></g>` +
    `</g></svg>`,
)}")`;


export function GrandBackdrop({ royal = false }: { royal?: boolean }) {
  return (
    <div className={s.backdrop} data-royal={royal || undefined} aria-hidden="true">
      <span className={s.velvet} />
      <span className={s.rays} />
      <span className={s.rosette} style={{ "--g": ROSETTE } as React.CSSProperties} />
      <span className={s.spot} />
      <span className={s.dust} />
      {royal && (
        <>
          <span className={s.damask} style={{ "--d": DAMASK } as React.CSSProperties} />
          <span className={s.beams} />
          <span className={s.silk} />
          <span className={s.horizon} />
        </>
      )}
      <span className={s.top} />
    </div>
  );
}
