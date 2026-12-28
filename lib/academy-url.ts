import { allLessons } from "@/lib/lessons";
import type { NumberedLesson } from "@/lib/types";

export const WRITESTACK_APP_URL = "https://www.writestack.io";

export const LESSON_PARAM = "episode";

/**
 * Lesson links from the previous Academy. The WriteStack app's "Learn more"
 * links still use them, so each one opens the lesson that replaced it.
 * "master-the-activity-center" has no replacement and opens the full list.
 */
const LEGACY_LESSON_SLUGS: Record<string, string> = {
  "my-notes": "create-schedule-notes",
  "build-first-queue": "create-schedule-notes",
  "organize-writestack-notes": "create-schedule-notes",
  "generate-personalized-notes": "quill-coach",
  "enhance-notes-generation": "quill-coach",
  "deep-statistics": "notes-statistics",
  "how-to-use-writestack-analytics": "notes-statistics",
  "writestack-follows": "follow-lists",
  "writestack-settings": "install-extension",
};

export const buildLessonPath = (slug: string): string =>
  `/?${LESSON_PARAM}=${slug}`;

export const buildAppUrl = (appPath: string): string =>
  `${WRITESTACK_APP_URL}${appPath}`;

export const findLessonBySlug = (
  slug: string | null
): NumberedLesson | null => {
  if (!slug) return null;
  const currentSlug = LEGACY_LESSON_SLUGS[slug] ?? slug;
  return allLessons.find((lesson) => lesson.slug === currentSlug) ?? null;
};
