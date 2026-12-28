import { LessonCard } from "@/components/lesson-card";
import { formatLessonsMeta } from "@/lib/lessons";
import type { AcademySection, NumberedLesson } from "@/lib/types";

type LessonSectionProps = {
  section: AcademySection;
  /** The section's lessons that match the current search. */
  lessons: NumberedLesson[];
  isWatched: (videoId: string) => boolean;
};

export const LessonSection = ({
  section,
  lessons,
  isWatched,
}: LessonSectionProps) => {
  const headingId = `${section.id}-title`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-1">
          <h2 id={headingId} className="text-2xl font-bold tracking-tight">
            {section.title}
          </h2>
          <p className="text-sm text-muted-foreground">{section.subtitle}</p>
        </div>
        <p className="shrink-0 text-sm text-muted-foreground">
          {formatLessonsMeta(section.lessons)}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <LessonCard
              lesson={lesson}
              isWatched={isWatched(lesson.videoId)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};
