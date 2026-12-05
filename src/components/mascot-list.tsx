"use client";

import { ComponentProps, useEffect, useRef } from "react";

/**
 * The list of year columns. It measures the least room any card leaves its
 * mascot and publishes it as --mascot-room, so all mascots can stand the same
 * size even when one card carries more text than the others.
 */
export default function MascotList(props: ComponentProps<"ol">) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current!;
    const rooms = Array.from(
      list.querySelectorAll<HTMLElement>(".year-column-room")
    );
    const observer = new ResizeObserver(() => {
      const least = Math.min(...rooms.map((room) => room.clientHeight));
      list.style.setProperty("--mascot-room", `${least}px`);
    });
    rooms.forEach((room) => observer.observe(room));
    return () => observer.disconnect();
  }, []);

  return <ol ref={ref} {...props} />;
}
