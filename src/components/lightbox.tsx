"use client";

import Image from "next/image";
import {
  AnimationPlaybackControls,
  PanInfo,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

export type LightboxLabels = {
  close: string;
  previous: string;
  next: string;
  // Followed by the photo's number.
  photo: string;
};

type ViewerProps = {
  images: string[];
  startIndex: number;
  title: string;
  labels: LightboxLabels;
  onClose: () => void;
  // Called with each photo on show, so the page can keep its thumbnail in view.
  onIndexChange?: (index: number) => void;
};

/** Full-screen photo viewer, open while `index` is set. */
export default function Lightbox({
  index,
  ...props
}: Omit<ViewerProps, "startIndex"> & { index: number | null }) {
  return index === null ? null : <Viewer startIndex={index} {...props} />;
}

// A swipe turns the page past this distance (px) or speed (px/s).
const swipeDistance = 80;
const swipeSpeed = 400;

// Space between two photos on the strip (px).
const gap = 24;

// The zoom crosses most of the screen, hence more than 300ms to open.
const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1];
const opening = { duration: 0.35, ease: easeOutExpo };
const closing = { duration: 0.25, ease: easeOutExpo };

const navButton =
  "pointer-events-auto absolute top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/10 text-white backdrop-blur transition active:scale-[0.97] [@media(hover:hover)]:hover:bg-white/20 max-sm:hidden";

type Slide = { step: number; controls?: AnimationPlaybackControls };

/**
 * How the current photo stands when the viewer is closed: moved and scaled from
 * its top-left corner, and cropped (top, right, bottom, left, radius) from `crop`
 * to `rest` as it opens. Without a crop it fades instead.
 */
type Zoom = {
  x: number;
  y: number;
  scale: number;
  crop?: number[];
  rest?: number[];
};

const lerp = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;

// The thumbnail of a photo on the page, if it is loaded and can be seen.
function thumbnailOf(src: string) {
  const img = document.querySelector<HTMLImageElement>(
    `a[href="${CSS.escape(src)}"] img`
  );
  if (!img?.naturalWidth) return null;
  const box = img.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const holds = (area: DOMRect) =>
    x > area.left && x < area.right && y > area.top && y < area.bottom;
  if (!holds(new DOMRect(0, 0, window.innerWidth, window.innerHeight)))
    return null;
  // A slider hides the photos outside its frame.
  for (let el = img.parentElement; el && el !== document.body; el = el.parentElement)
    if (getComputedStyle(el).overflow !== "visible" && !holds(el.getBoundingClientRect()))
      return null;
  return img;
}

function Viewer({
  images,
  startIndex,
  title,
  labels,
  onClose,
  onIndexChange,
}: ViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const thumbsPlaced = useRef(false);
  const sliding = useRef<Slide | null>(null);
  const closing = useRef(false);
  const panOrigin = useRef(0);
  const zoom = useRef<Zoom>({ x: 0, y: 0, scale: 1 });
  // The link the photo lands on as the viewer closes: focus goes back there.
  const landing = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  // 0 while the viewer is closed, 1 once open: drives the zoom and every fade.
  const progress = useMotionValue(0);
  // Not wrapped, so each photo keeps its element while the strip moves.
  const [position, setPosition] = useState(startIndex);
  // The thumbnail is already loaded: it stands in while the photo loads.
  const [placeholder] = useState(() => thumbnailOf(images[startIndex])?.currentSrc);

  const count = images.length;
  const wrap = (i: number) => ((i % count) + count) % count;
  const index = wrap(position);
  const distance = () => stageRef.current!.offsetWidth + gap;

  const photoTransform = useTransform(progress, (v) => {
    const z = zoom.current;
    if (v === 1) return "none";
    return `translate(${lerp(z.x, 0, v)}px, ${lerp(z.y, 0, v)}px) scale(${lerp(z.scale, 1, v)})`;
  });
  const photoClip = useTransform(progress, (v) => {
    const { crop, rest } = zoom.current;
    if (v === 1 || !crop || !rest) return "none";
    const [top, right, bottom, left, radius] = crop.map((n, i) => lerp(n, rest[i], v));
    return `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
  });
  const photoOpacity = useTransform(progress, (v) => (zoom.current.crop ? 1 : v));

  // Where the current photo must stand to cover its thumbnail: the thumbnail
  // shows it scaled down and cropped to fill its frame.
  const zoomTo = (src: string): Zoom => {
    const thumb = thumbnailOf(src);
    const stage = stageRef.current;
    const photo = stage?.querySelector("img");
    if (reduceMotion || !thumb || !stage || !photo)
      return { x: 0, y: 0, scale: reduceMotion ? 1 : 0.96 };
    const t = thumb.getBoundingClientRect();
    const p = stage.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(photo).paddingLeft);
    const ratio = thumb.naturalWidth / thumb.naturalHeight;
    const width = Math.min(p.width - 2 * padding, p.height * ratio);
    const height = width / ratio;
    const left = (p.width - width) / 2;
    const top = (p.height - height) / 2;
    const scale = Math.max(t.width / width, t.height / height);
    const cropX = (width - t.width / scale) / 2;
    const cropY = (height - t.height / scale) / 2;
    const radius = parseFloat(getComputedStyle(thumb).borderRadius) / scale;
    const rest = [top, p.width - left - width, p.height - top - height, left, 0];
    return {
      x: t.left - p.left - scale * (left + cropX),
      y: t.top - p.top - scale * (top + cropY),
      scale,
      crop: [rest[0] + cropY, rest[1] + cropX, rest[2] + cropY, rest[3] + cropX, radius],
      rest,
    };
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    settle();
    x.set(0);
    const current = stageRef.current?.querySelector<HTMLElement>("[data-current]");
    const src = current?.dataset.src ?? images[index];
    zoom.current = zoomTo(src);
    landing.current = thumbnailOf(src)?.closest("a") ?? null;
    animate(progress, 0, { ...closing, onComplete: onClose });
  };

  // Ends a running slide where it stands: the photo it was heading for becomes
  // the current one and the strip shifts back by one photo, so nothing moves.
  const settle = () => {
    const slide = sliding.current;
    if (!slide) return;
    sliding.current = null;
    slide.controls?.stop();
    flushSync(() => setPosition((p) => p + slide.step));
    x.set(x.get() + slide.step * distance());
  };

  const slideBy = (step: number, velocity = x.getVelocity()) => {
    if (closing.current) return;
    settle();
    const slide: Slide = { step };
    sliding.current = slide;
    slide.controls = animate(x, -step * distance(), {
      ...(reduceMotion
        ? { duration: 0 }
        : { type: "spring", duration: 0.35, bounce: 0, velocity, restDelta: 0.5 }),
      onComplete: () => sliding.current === slide && settle(),
    });
  };

  // Keys and thumbnails change the photo at once.
  const jump = (step: number) => {
    if (closing.current) return;
    settle();
    x.set(0);
    setPosition((p) => p + step);
  };

  // <dialog> traps focus and handles Escape; the page behind stops scrolling.
  // It opens before the first paint, so the photo can be measured on its thumbnail.
  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    dialog.showModal();
    root.style.overflow = "hidden";
    zoom.current = zoomTo(images[startIndex]);
    const opened = animate(progress, 1, opening);
    return () => {
      opened.stop();
      root.style.overflow = overflow;
      dialog.close();
      (landing.current ?? opener)?.focus();
    };
    // Runs once, when the viewer opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    onIndexChange?.(index);
    // Reports a new photo, not a new callback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // The strip opens on the current thumbnail, then glides to the next ones.
  // Only the strip scrolls: scrollIntoView would also scroll its ancestors.
  useEffect(() => {
    const thumb = thumbsRef.current?.children[index];
    const strip = thumbsRef.current?.parentElement;
    if (!thumb || !strip) return;
    const t = thumb.getBoundingClientRect();
    const s = strip.getBoundingClientRect();
    strip.scrollTo({
      left: strip.scrollLeft + t.left + t.width / 2 - (s.left + s.width / 2),
      behavior: thumbsPlaced.current && !reduceMotion ? "smooth" : "auto",
    });
    thumbsPlaced.current = true;
  }, [index, reduceMotion]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") jump(1);
    if (event.key === "ArrowLeft") jump(-1);
  };

  const swipe =
    count > 1
      ? {
          onPanStart: () => {
            settle();
            panOrigin.current = x.get();
          },
          onPan: (_: PointerEvent, { offset }: PanInfo) =>
            x.set(panOrigin.current + offset.x),
          onPanEnd: (_: PointerEvent, { offset, velocity }: PanInfo) => {
            if (offset.x < -swipeDistance || velocity.x < -swipeSpeed)
              slideBy(1, velocity.x);
            else if (offset.x > swipeDistance || velocity.x > swipeSpeed)
              slideBy(-1, velocity.x);
            else slideBy(0, velocity.x);
          },
        }
      : {};

  const positions =
    count > 1 ? [position - 1, position, position + 1] : [position];

  // The dialog clips rather than hides its overflow: hidden would leave it
  // scrollable towards the photos waiting either side of the current one.
  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none flex-col overflow-clip border-0 bg-transparent p-0 text-white open:flex backdrop:bg-transparent"
    >
      <motion.div
        style={{ opacity: progress }}
        className="absolute inset-0 -z-10 bg-slate-950/95"
      />

      <motion.header
        style={{ opacity: progress }}
        className="flex h-14 shrink-0 items-center justify-between px-4"
      >
        <p className="text-sm tabular-nums text-white/70">
          {index + 1} / {count}
        </p>
        <button
          onClick={close}
          aria-label={labels.close}
          className="grid h-11 w-11 place-items-center rounded-full transition active:scale-[0.97] [@media(hover:hover)]:hover:bg-white/10"
        >
          <X size={22} />
        </button>
      </motion.header>

      {/* Above the header and thumbnails, which the photo crosses as it zooms. */}
      <div ref={stageRef} className="relative z-10 min-h-0 flex-1">
        {/* The photos sit side by side on one strip, which the finger moves. */}
        <motion.div
          style={{ x, touchAction: "pan-y" }}
          className="absolute inset-0"
          {...swipe}
        >
          {positions.map((p) => {
            const offset = p - position;
            return (
              <div
                key={p}
                aria-hidden={offset !== 0}
                data-current={offset === 0 || undefined}
                data-src={images[wrap(p)]}
                className="absolute inset-0"
                style={{
                  transform: `translateX(calc(${offset * 100}% + ${offset * gap}px))`,
                }}
              >
                <motion.div
                  className="absolute inset-0 origin-top-left bg-contain bg-center bg-no-repeat [background-origin:content-box] sm:px-20"
                  style={{
                    ...(offset === 0
                      ? { transform: photoTransform, clipPath: photoClip, opacity: photoOpacity }
                      : {}),
                    backgroundImage:
                      wrap(p) === startIndex && placeholder
                        ? `url("${placeholder}")`
                        : undefined,
                  }}
                >
                  <Image
                    src={images[wrap(p)]}
                    alt={`${labels.photo} ${wrap(p) + 1}`}
                    fill
                    sizes="100vw"
                    loading="eager"
                    draggable={false}
                    className="select-none object-contain sm:px-20"
                  />
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {count > 1 && (
          <motion.div
            style={{ opacity: progress }}
            className="pointer-events-none absolute inset-0"
          >
            <button
              onClick={() => slideBy(-1)}
              aria-label={labels.previous}
              className={`${navButton} left-4`}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => slideBy(1)}
              aria-label={labels.next}
              className={`${navButton} right-4`}
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </div>

      {count > 1 && (
        <motion.div
          style={{ opacity: progress }}
          className="shrink-0 overflow-x-auto px-4 py-3"
        >
          <div ref={thumbsRef} className="mx-auto flex w-max gap-2">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => jump(i - index)}
                aria-label={`${labels.photo} ${i + 1}`}
                aria-current={i === index}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition ${
                  i === index
                    ? "opacity-100 ring-2 ring-white"
                    : "opacity-40 [@media(hover:hover)]:hover:opacity-80"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
