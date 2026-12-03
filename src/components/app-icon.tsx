import { Event } from "@/models/event";

// An edition's app icon, shaped like the tile of an installed app.
export default function AppIcon({
  event,
  className,
}: {
  event: Event;
  className: string;
}) {
  if (!event.logo) {
    return null;
  }

  return (
    <span
      className={`block shrink-0 overflow-hidden rounded-[22%] ${className}`}
      style={{ backgroundColor: event.logoBackground }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={event.logo} alt="" className="h-full w-full object-contain" />
    </span>
  );
}
