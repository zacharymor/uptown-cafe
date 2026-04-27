import { darkUiBackground } from "@/lib/assets";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Extra black overlay on top of texture (0 = none, 1 = full black) */
  overlayOpacity?: number;
  /** Optional extra full-bleed wash above main overlay (Tailwind classes), e.g. `bg-black/35` */
  additionalWash?: string;
  as?: "div" | "header" | "footer" | "section";
  id?: string;
  "aria-labelledby"?: string;
};

export function DarkTextureSurface({
  children,
  className = "",
  overlayOpacity = 0.5,
  additionalWash,
  as,
  id,
  "aria-labelledby": ariaLabelledby,
}: Props) {
  const Tag = as ?? "div";

  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`relative isolate overflow-hidden ${className}`.trim()}
    >
      {/* z-0: texture */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${darkUiBackground})` }}
      />
      {/* z-[1]: primary darken */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-black"
        style={{ opacity: overlayOpacity }}
      />
      {/* z-[2]: optional second wash (still below content) */}
      {additionalWash ? (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 z-[2] ${additionalWash}`}
        />
      ) : null}
      {/* z-[3]: interactive content — must stay on top */}
      <div className="relative z-[3]">{children}</div>
    </Tag>
  );
}
