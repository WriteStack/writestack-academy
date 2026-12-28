import Image from "next/image";
import Link from "next/link";
import { Check, Play } from "lucide-react";
import { buildLessonPath } from "@/lib/academy-url";
import { formatDuration, formatLessonNumber } from "@/lib/lessons";
import type { NumberedLesson } from "@/lib/types";

type LessonCardProps = {
  lesson: NumberedLesson;
  isWatched: boolean;
};

export const LessonCard = ({ lesson, isWatched }: LessonCardProps) => (
  <Link
    href={buildLessonPath(lesson.slug)}
    scroll={false}
    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transform-none"
  >
    <div className="relative aspect-video border-b border-border bg-muted">
      <Image
        src={`/thumbnails/${lesson.slug}.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none">
          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute left-3 top-3 flex items-center gap-2 text-xs font-semibold">
        <span className="rounded-md bg-black/75 px-2 py-1 tabular-nums text-white">
          <span className="sr-only">Lesson </span>
          {formatLessonNumber(lesson.number)}
        </span>
        {lesson.number === 1 && (
          <span className="rounded-md border border-primary/30 bg-orange-50 px-2 py-1 text-orange-800">
            Start Here
          </span>
        )}
      </span>
      {isWatched && (
        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm">
          <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
          <span className="sr-only">Watched</span>
        </span>
      )}
      <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-xs font-medium tabular-nums text-white">
        {formatDuration(lesson.durationSeconds)}
      </span>
    </div>
    <div className="flex flex-col gap-1.5 p-5">
      <h3 className="line-clamp-2 text-base font-semibold leading-snug">
        {lesson.title}
      </h3>
      <p className="line-clamp-2 text-sm text-muted-foreground">
        {lesson.summary}
      </p>
    </div>
  </Link>
);
