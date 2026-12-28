"use client";

import { Suspense, useState } from "react";
import { AcademyHero } from "@/components/academy-hero";
import { LessonFilters } from "@/components/lesson-filters";
import { LessonPlayerDialog } from "@/components/lesson-player-dialog";
import { LessonSection } from "@/components/lesson-section";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { academySections, filterLessons } from "@/lib/lessons";

export const AcademyLibrary = () => {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const { isWatched, markAsWatched, toggleWatched } = useProgress();

  const visibleSections = academySections
    .map((section) => ({
      section,
      lessons: filterLessons(activeSectionId, query).filter(
        (lesson) => lesson.sectionId === section.id
      ),
    }))
    .filter(({ lessons }) => lessons.length > 0);

  const handleClearFilters = () => {
    setActiveSectionId(null);
    setQuery("");
  };

  return (
    <>
      <AcademyHero isWatched={isWatched} />
      <LessonFilters
        activeSectionId={activeSectionId}
        query={query}
        onSectionChange={setActiveSectionId}
        onQueryChange={setQuery}
      />
      <div className="flex flex-col gap-16">
        {visibleSections.map(({ section, lessons }) => (
          <LessonSection
            key={section.id}
            section={section}
            lessons={lessons}
            isWatched={isWatched}
          />
        ))}
        {visibleSections.length === 0 && (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border px-6 py-16 text-center">
            <p className="text-sm text-muted-foreground">
              No lessons match your search.
            </p>
            <Button variant="outline" size="sm" onClick={handleClearFilters}>
              Show all lessons
            </Button>
          </div>
        )}
      </div>
      <Suspense fallback={null}>
        <LessonPlayerDialog
          isWatched={isWatched}
          onMarkWatched={markAsWatched}
          onToggleWatched={toggleWatched}
        />
      </Suspense>
    </>
  );
};
