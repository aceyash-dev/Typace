import { FONT_VIEW } from "../lib/fonts.js";

/** NEW indicator. The label uses MagicUI's AnimatedShinyText sweep, recoloured with the site accent. */
export default function FontNewBadge({ variant = FONT_VIEW.CARD }) {
  if (variant === FONT_VIEW.PEEK) return <span className="peek-new">NEW</span>;
  return (
    <>
      <i className="meta-dot" aria-hidden="true" />
      <span className="font-new-badge shiny-text">NEW</span>
    </>
  );
}
