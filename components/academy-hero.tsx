import Link from "next/link";
import { CheckCircle2, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { buildLessonPath } from "@/lib/academy-url";
import { allLessons, formatLessonsMeta } from "@/lib/lessons";

type AcademyHeroProps = {
  isWatched: (videoId: string) => boolean;
};

export const AcademyHero = ({ isWatched }: AcademyHeroProps) => {
  const total = allLessons.length;
  const watchedCount = allLessons.filter((lesson) =>
    isWatched(lesson.videoId)
  ).length;
  const nextLesson = allLessons.find((lesson) => !isWatched(lesson.videoId));

  return (
    <section
      aria-labelledby="academy-title"
      className="flex flex-col gap-8 rounded-xl border border-border bg-linear-to-br from-primary/10 via-primary/5 to-background p-6 sm:p-8 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex max-w-xl flex-col items-start gap-3">
        <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
          {formatLessonsMeta(allLessons)} total
        </span>
        <h1
          id="academy-title"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          WriteStack Academy
        </h1>
        <p className="text-base text-muted-foreground">
          Short videos that show you how to grow your Substack with WriteStack.
        </p>
      </div>

      <div className="flex w-full flex-col gap-4 md:w-72 md:shrink-0">
        <div className="flex flex-col gap-2">
          <p id="academy-progress" className="text-sm font-medium">
            {watchedCount} of {total} watched
          </p>
          <div
            role="progressbar"
            aria-labelledby="academy-progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={watchedCount}
            className="h-2 overflow-hidden rounded-full bg-primary/15"
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
              style={{ width: `${(watchedCount / total) * 100}%` }}
            />
          </div>
        </div>
        {nextLesson ? (
          <Link
            href={buildLessonPath(nextLesson.slug)}
            scroll={false}
            className={buttonVariants()}
          >
            <Play aria-hidden="true" />
            {watchedCount === 0
              ? "Start with lesson 1"
              : `Continue with lesson ${nextLesson.number}`}
          </Link>
        ) : (
          <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            You watched every lesson
          </p>
        )}
      </div>
    </section>
  );
};
