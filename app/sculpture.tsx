"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Preview = { id: string; name: string; image: string };

const icons = [
  "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM12 6a3 3 0 1 0 .01 6A3 3 0 1 0 12 6",
  "m13 2-10 12h8l-1 8 11-13h-9z",
  "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
];

export function Sculpture({ projects, locale }: { projects: Preview[]; locale: "en" | "ar" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, select] = useState<number | null>(null);
  const [visited, mark] = useState<number[]>([]);
  const project = active === null ? null : projects[active];
  const arabic = locale === "ar";
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function close() {
    if (active !== null) buttons.current[active]?.focus({ preventScroll: true });
    select(null);
  }

  useEffect(() => {
    const canvas = ref.current!;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import("./knot").then(({ mountKnot }) => {
      if (!cancelled) dispose = mountKnot(canvas);
    }).catch(() => { /* The poster remains visible without WebGL. */ })
      .finally(() => {
        if (!cancelled) document.documentElement.classList.add("sc-ready");
      });
    return () => {
      cancelled = true;
      document.documentElement.classList.remove("sc-ready");
      dispose?.();
    };
  }, []);

  return (
    <figure className="hero-art" data-project={project?.id}
      aria-label={arabic ? "استكشف المشاريع" : "Explore projects"}
      onKeyDown={e => { if (e.key === "Escape") close(); }}>
      <div className="orbit" />
      <canvas ref={ref} aria-hidden="true" />
      <i className="star" /><i className="star" /><i className="star" />
      {projects.map(({ id, name }, i) => (
        <button key={id} ref={el => { buttons.current[i] = el; }}
          className={`beacon beacon-${id}`} aria-pressed={i === active}
          aria-label={arabic ? `معاينة ${name}` : `Preview ${name}`}
          onClick={() => {
            select(active === i ? null : i);
            if (!visited.includes(i)) mark([...visited, i]);
          }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={visited.includes(i) && active !== i ? "M3 12l6 6L21 6" : icons[i]} />
          </svg>
          {name}
        </button>
      ))}
      <div aria-live="polite">
        {project && (
          <div key={project.id} className="portal" dir={arabic ? "rtl" : "ltr"}>
            <a href={`#${project.id}`}>
              <Image src={project.image} width={480} height={320} alt="" unoptimized />
              <span>{arabic ? "عرض" : "View"} <bdi>{project.name}</bdi> ↗</span>
            </a>
            <button onClick={close} aria-label={arabic ? "إغلاق" : "Close preview"}>×</button>
          </div>
        )}
      </div>
    </figure>
  );
}
