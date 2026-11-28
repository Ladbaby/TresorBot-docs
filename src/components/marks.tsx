/**
 * Brand marks, resolved from an icon CDN by name.
 *
 * There is no list of known brands in this file, and adding one needs no edit
 * here. Given a name, the component tries candidate URLs in order:
 *
 *   lobehub/<name>-color.svg    branded full-colour variant
 *   lobehub/<name>.svg
 *   simple/<name>.svg           simple-icons has no -color set
 *
 * The first that responds wins. So a new brand is a change at the call site —
 * `<Mark name="somebrand" />` — and nothing more.
 *
 * Why two CDNs: lobehub covers AI products and carries branded colour
 * variants; simple-icons covers general software and fills gaps lobehub has
 * (Telegram). lobehub is asked first because its marks are the product logos
 * rather than the parent company's.
 *
 * Why two rendering modes: some marks are full-colour SVGs, which an <img>
 * shows as intended. Others are single-colour glyphs — simple-icons ships bare
 * paths, lobehub's pi uses fill="currentColor". Inside an <img> the SVG is its
 * own document, so currentColor resolves to black and the mark vanishes on a
 * dark background. Those are painted as a CSS mask in currentColor instead,
 * which follows the theme. The mode is detected from the file itself, not
 * configured per brand.
 */

import { useEffect, useState } from "react";

/** Icon CDNs in priority order. */
const CDNS = [
  {
    base: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons",
    /** Lobehub publishes a "-color" variant alongside the flat slug. */
    hasColorVariant: true,
  },
  {
    base: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons",
    hasColorVariant: false,
  },
];

type Resolved = {
  src: string;
  /** True when the glyph should take the surrounding text colour. */
  mono: boolean;
};

/** Candidate URLs for a name, in the order they should be tried. */
function candidateURLs(name: string): string[] {
  // Both CDNs use lowercase slugs, so normalise before building URLs. This keeps
  // a call site free to write "ClaudeCode" or "claudecode".
  const slug = name.trim().toLowerCase();
  const urls: string[] = [];
  for (const cdn of CDNS) {
    if (cdn.hasColorVariant) {
      urls.push(`${cdn.base}/${slug}-color.svg`);
    }
    urls.push(`${cdn.base}/${slug}.svg`);
  }
  return urls;
}

/**
 * A mark is monochrome when it carries no colour of its own. Such an SVG paints
 * black inside an <img>, so it needs the mask treatment to be visible in the
 * dark theme. Gradients (fill="url(#...)") and hex fills count as colour.
 */
function isMonochrome(svg: string): boolean {
  const fills = [...svg.matchAll(/fill\s*=\s*"([^"]*)"/gi)].map((m) =>
    m[1].trim().toLowerCase(),
  );
  return !fills.some(
    (f) => f !== "" && f !== "none" && f !== "currentcolor" && f !== "inherit",
  );
}

/**
 * Resolves one name to a usable icon. Results are cached per name, and the
 * promise is cached rather than the value so concurrent marks on one page share
 * a single round of requests.
 */
const cache = new Map<string, Promise<Resolved | null>>();

async function resolveMark(name: string): Promise<Resolved | null> {
  for (const src of candidateURLs(name)) {
    try {
      const response = await fetch(src);
      if (!response.ok) {
        continue;
      }
      return { src, mono: isMonochrome(await response.text()) };
    } catch {
      // Network error: fall through to the next candidate.
    }
  }
  return null;
}

function loadMark(name: string): Promise<Resolved | null> {
  const cached = cache.get(name);
  if (cached) {
    return cached;
  }
  const pending = resolveMark(name);
  cache.set(name, pending);
  return pending;
}

type MarkProps = {
  /** Slug on the CDN, e.g. "claudecode", "codex", "pi", "telegram". */
  name: string;
  className?: string;
};

/**
 * Renders a brand mark for `name`, or nothing at all if no CDN has it. The
 * className is applied in every state, so its box is reserved before the icon
 * arrives and the row does not shift.
 */
export function Mark({ name, className }: MarkProps) {
  const [resolved, setResolved] = useState<Resolved | null | undefined>();

  useEffect(() => {
    let cancelled = false;
    setResolved(undefined);
    loadMark(name).then((result) => {
      if (!cancelled) {
        setResolved(result);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [name]);

  // Still loading, or no CDN had the mark: hold the space, draw nothing.
  if (!resolved) {
    return <span className={className} aria-hidden="true" />;
  }

  if (resolved.mono) {
    return (
      <span
        role="img"
        aria-label={name}
        className={className}
        style={{
          display: "inline-block",
          backgroundColor: "currentColor",
          WebkitMask: `url("${resolved.src}") center / contain no-repeat`,
          mask: `url("${resolved.src}") center / contain no-repeat`,
        }}
      />
    );
  }

  return (
    <img
      src={resolved.src}
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      decoding="async"
      className={className}
    />
  );
}
