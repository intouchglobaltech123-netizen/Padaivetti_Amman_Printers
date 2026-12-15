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

export function GrandBackdrop() {
  return (
    <div className={s.backdrop} aria-hidden="true">
      <span className={s.velvet} />
      <span className={s.rays} />
      <span className={s.rosette} style={{ "--g": ROSETTE } as React.CSSProperties} />
      <span className={s.spot} />
      <span className={s.dust} />
      <span className={s.top} />
    </div>
  );
}
