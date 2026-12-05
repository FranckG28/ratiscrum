"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MouseEvent, useRef, useState } from "react";
import Lightbox, { LightboxLabels } from "./lightbox";

// A press that travels further than this (px) is a drag, not a click.
const dragSlop = 6;

const roundButton =
  "grid h-11 w-11 place-items-center rounded-full bg-slate-800 text-white transition active:scale-[0.96] disabled:cursor-default disabled:opacity-35 [@media(hover:hover)]:enabled:hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

/**
 * The project's screens on a strip that scrolls natively: touch, trackpad and
 * arrow keys. It runs out to main's edges while each screen snaps in line with
 * the text. A screen dims into the edition's colour as it leaves the snap point
 * (globals.css). The current screen opens the full-screen viewer.
 */
export default function ImageSlider({
  images,
  title,
  labels,
  color,
}: {
  images: string[];
  title: string;
  labels: LightboxLabels;
  color: string;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const pressX = useRef(0);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: images.length < 2 });
  const [open, setOpen] = useState<number | null>(null);
  const count = images.length;

  // One screen and the gap after it (px).
  const step = () => {
    const strip = stripRef.current!;
    const first = strip.children[0] as HTMLElement;
    return first.offsetWidth + parseFloat(getComputedStyle(strip).columnGap);
  };

  const onScroll = () => {
    const strip = stripRef.current!;
    // Scroll positions can be fractional: within 2px of an edge is at it.
    const start = strip.scrollLeft <= 2;
    // The last screen cannot reach the snap line: it stops at the end.
    const end = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 2;
    setIndex(end ? count - 1 : Math.round(strip.scrollLeft / step()));
    setEdges((edges) =>
      edges.start === start && edges.end === end ? edges : { start, end }
    );
  };

  const scrollTo = (i: number, smooth = true) =>
    stripRef.current!.scrollTo({
      left: i * step(),
      behavior:
        smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "auto",
    });

  const onScreenClick = (event: MouseEvent, i: number) => {
    // A mouse does not scroll the strip, so a drag ends as a click in place:
    // it opens nothing. Keyboard clicks (detail 0) have no press to measure.
    if (event.detail > 0 && Math.abs(event.clientX - pressX.current) > dragSlop)
      return event.preventDefault();
    // A modified click keeps the browser's own behaviour, such as a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (i === index) setOpen(i);
    else scrollTo(i);
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={stripRef}
        onScroll={onScroll}
        onPointerDown={(event) => (pressX.current = event.clientX)}
        role="region"
        aria-label={title}
        tabIndex={0}
        // Runs out to main's edges; the screens still snap in line with the text.
        className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-2 [scrollbar-color:theme(colors.slate.600)_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
      >
        {images.map((src, i) => (
          <a
            key={src}
            href={src}
            draggable={false}
            onClick={(event) => onScreenClick(event, i)}
            className={`project-screen relative aspect-[16/10] w-[min(85%,44rem)] shrink-0 snap-start ${
              i === index ? "cursor-zoom-in" : "cursor-pointer"
            }`}
          >
            <span className="project-screen-frame absolute inset-0 block">
              <Image
                src={src}
                alt={`${labels.photo} ${i + 1}`}
                fill
                sizes="(max-width: 1024px) 85vw, 704px"
                draggable={false}
                className="rounded-xl object-cover"
              />
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
              <span
                className="project-screen-dim pointer-events-none absolute inset-0 rounded-xl opacity-0"
                style={{ backgroundColor: color }}
              />
            </span>
          </a>
        ))}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="text-sm tabular-nums text-slate-400">
            {index + 1} / {count}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => scrollTo(index - 1)}
              disabled={edges.start}
              aria-label={labels.previous}
              className={roundButton}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => scrollTo(index + 1)}
              disabled={edges.end}
              aria-label={labels.next}
              className={roundButton}
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}

      <Lightbox
        images={images}
        index={open}
        title={title}
        labels={labels}
        onClose={() => setOpen(null)}
        // Behind the viewer the strip keeps to its photo, lit and full size,
        // so closing lands on it.
        onIndexChange={(i) => scrollTo(i, false)}
      />
    </div>
  );
}
