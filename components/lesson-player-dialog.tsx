"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { LoomPlayer } from "@/components/loom-player";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  LESSON_PARAM,
  buildAppUrl,
  buildLessonPath,
  findLessonBySlug,
} from "@/lib/academy-url";
import { allLessons } from "@/lib/lessons";
import type { NumberedLesson } from "@/lib/types";
import { cn } from "@/lib/utils";

type LessonPlayerDialogProps = {
  isWatched: (videoId: string) => boolean;
  onMarkWatched: (videoId: string) => void;
  onToggleWatched: (videoId: string) => void;
};

type LessonNavLinkProps = {
  lesson: NumberedLesson;
  direction: "previous" | "next";
};

const LessonNavLink = ({ lesson, direction }: LessonNavLinkProps) => {
  const isNext = direction === "next";
  const Icon = isNext ? ArrowRight : ArrowLeft;

  return (
    <Link
      href={buildLessonPath(lesson.slug)}
      replace
      scroll={false}
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isNext && "flex-row-reverse text-right sm:col-start-2"
      )}
    >
      <Icon
        className="h-4 w-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-muted-foreground">
          {isNext ? "Next lesson" : "Previous lesson"}
        </span>
        <span className="block truncate text-sm font-medium">
          {lesson.title}
        </span>
      </span>
    </Link>
  );
};

/** Plays the lesson named in the URL, so lessons can be linked and shared. */
export const LessonPlayerDialog = ({
  isWatched,
  onMarkWatched,
  onToggleWatched,
}: LessonPlayerDialogProps) => {
  const router = useRouter();
  const openerRef = useRef<Element | null>(null);
  const lesson = findLessonBySlug(useSearchParams().get(LESSON_PARAM));

  if (!lesson) return null;

  const watched = isWatched(lesson.videoId);
  const previousLesson = allLessons[lesson.number - 2];
  const nextLesson = allLessons[lesson.number];
  const WatchedIcon = watched ? CheckCircle2 : Circle;

  // By default the dialog would focus the video frame, which swallows Esc.
  const handleOpenAutoFocus = (event: Event) => {
    event.preventDefault();
    openerRef.current = document.activeElement;
    if (event.target instanceof HTMLElement) event.target.focus();
  };

  const handleCloseAutoFocus = () => {
    if (openerRef.current instanceof HTMLElement) {
      openerRef.current.focus({ preventScroll: true });
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) router.replace("/", { scroll: false });
  };

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={handleOpenAutoFocus}
        onCloseAutoFocus={handleCloseAutoFocus}
        className="flex max-h-[calc(100dvh-2rem)] w-[max(min(56rem,100vw-2rem,(100dvh-24.5rem)*16/9),min(40.5rem,100vw-2rem))] max-w-none flex-col gap-4 overflow-y-auto rounded-xl p-4 outline-none sm:rounded-xl sm:p-6"
      >
        <div className="flex flex-col gap-1.5 pr-8">
          <p className="text-xs font-medium text-muted-foreground">
            {lesson.sectionTitle}
            <span aria-hidden="true"> / </span>
            <span className="whitespace-nowrap">
              Lesson {lesson.number} of {allLessons.length}
            </span>
          </p>
          <DialogTitle className="text-lg leading-snug sm:text-xl">
            {lesson.title}
          </DialogTitle>
          <DialogDescription>{lesson.summary}</DialogDescription>
        </div>

        <LoomPlayer
          videoId={lesson.videoId}
          title={lesson.title}
          onNearlyFinished={onMarkWatched}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button
            variant="outline"
            aria-pressed={watched}
            onClick={() => onToggleWatched(lesson.videoId)}
            className={cn(
              watched &&
                "border-emerald-600/40 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-800"
            )}
          >
            <WatchedIcon aria-hidden="true" />
            {watched ? "Watched" : "Mark as watched"}
          </Button>
          <a
            href={buildAppUrl(lesson.appPath)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants()}
          >
            Open in WriteStack
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <nav
          aria-label="Lessons"
          className="grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2"
        >
          {previousLesson && (
            <LessonNavLink lesson={previousLesson} direction="previous" />
          )}
          {nextLesson && <LessonNavLink lesson={nextLesson} direction="next" />}
        </nav>
      </DialogContent>
    </Dialog>
  );
};
