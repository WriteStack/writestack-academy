import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { academySections } from "@/lib/lessons";
import { cn } from "@/lib/utils";

type LessonFiltersProps = {
  /** `null` shows every section. */
  activeSectionId: string | null;
  query: string;
  onSectionChange: (sectionId: string | null) => void;
  onQueryChange: (query: string) => void;
};

const filterOptions: { id: string | null; label: string }[] = [
  { id: null, label: "All" },
  ...academySections.map(({ id, title }) => ({ id, label: title })),
];

export const LessonFilters = ({
  activeSectionId,
  query,
  onSectionChange,
  onQueryChange,
}: LessonFiltersProps) => (
  <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
    <div className="relative lg:w-64 lg:shrink-0">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search lessons"
        aria-label="Search lessons"
        className="pl-9"
      />
    </div>
    <div
      role="group"
      aria-label="Filter lessons by section"
      className="flex flex-wrap gap-2"
    >
      {filterOptions.map(({ id, label }) => {
        const isActive = id === activeSectionId;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSectionChange(id)}
            className={cn(
              "h-9 cursor-pointer rounded-full border border-border bg-background px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              isActive &&
                "border-foreground bg-foreground text-background hover:bg-foreground hover:text-background"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  </div>
);
