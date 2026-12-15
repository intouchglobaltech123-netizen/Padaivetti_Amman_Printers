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

/** an ornate gold corner flourish (top-left; the others are mirrored in CSS) */
const FLOURISH = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='100' height='100'>` +
    `<g fill='none' stroke='rgb(230,200,119)' stroke-width='1.2' stroke-linecap='round'>` +
    `<path d='M4 96V22Q4 4 22 4H96'/>` +
    `<path d='M11 80V28Q11 11 28 11H80' stroke-opacity='.6'/>` +
    `<path d='M20 52C20 30 30 20 52 20' stroke-opacity='.9'/>` +
    `<path d='M20 52C28 52 32 46 30 40C28 34 21 36 22 42'/>` +
    `<path d='M52 20C52 28 46 32 40 30C34 28 36 21 42 22'/>` +
    `<path d='M26 26C34 34 40 36 46 36' stroke-opacity='.7'/>` +
    `<path d='M26 26C34 34 36 40 36 46' stroke-opacity='.7'/>` +
    `</g><g fill='rgb(230,200,119)'><circle cx='26' cy='26' r='3.2'/><circle cx='96' cy='4' r='1.8'/><circle cx='4' cy='96' r='1.8'/>` +
    `<path d='M60 4l4 -3l4 3l-4 3z'/><path d='M4 60l-3 4l3 4l3 -4z'/></g></svg>`,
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
          <span className={s.bokeh} />
          <span className={s.silk} />
          <span className={s.horizon} />
        </>
      )}
      <span className={s.top} />
      {royal && (
        <span className={s.frame} style={{ "--f": FLOURISH } as React.CSSProperties}>
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  );
}
