import AppIcon from "@/components/app-icon";
import { Event } from "@/models/event";

// An edition's app: its icon, when it has one, and its name.
export default function ProjectName({ event }: { event: Event }) {
  const { projectName, accent } = event;

  return (
    <span className="flex items-center gap-3">
      <AppIcon event={event} className="h-12 w-12" />
      <span>
        {accent && projectName.startsWith("Rati") ? (
          <>
            Rati<span style={{ color: accent }}>{projectName.slice(4)}</span>
          </>
        ) : (
          projectName
        )}
      </span>
    </span>
  );
}
