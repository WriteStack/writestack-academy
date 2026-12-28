import type { AcademySection, Lesson, NumberedLesson } from "@/lib/types";

export const academySections: AcademySection[] = [
  {
    id: "start-here",
    title: "Start Here",
    subtitle: "Get set up and connected in under 2 minutes.",
    lessons: [
      {
        slug: "welcome",
        title: "Welcome to WriteStack Academy Overview",
        summary:
          "Quick tour of what you'll learn and how to get the most out of WriteStack.",
        videoId: "eba586f1bab348b6ad630488566fe10f",
        durationSeconds: 27,
        appPath: "/home",
      },
      {
        slug: "install-extension",
        title: "How to Sign Up and Install WriteStack Extension",
        summary:
          "Create your account, install the Chrome extension, and connect Substack.",
        videoId: "3fb8c29a1310461782c7e5ca3e9904fb",
        durationSeconds: 99,
        appPath: "/onboarding",
      },
    ],
  },
  {
    id: "notes-daily-growth",
    title: "Notes & Daily Growth",
    subtitle:
      "Build a daily Notes habit, grow with Follow Lists, and convert subscribers automatically.",
    lessons: [
      {
        slug: "create-schedule-notes",
        title: "How to Create and Schedule Notes",
        summary: "Write, queue, and schedule Notes in your posting slots.",
        videoId: "9799c0b434c744ecbfd2afbd10ac0302",
        durationSeconds: 275,
        appPath: "/notes",
      },
      {
        slug: "quill-coach",
        title: "WriteStack Quill Coach",
        summary:
          "Use Quill Coach to brainstorm, draft, tag, and build repeatable routines.",
        videoId: "0a4bdaf3f20a4baa9ecf5490c1340edf",
        durationSeconds: 380,
        appPath: "/coach",
      },
      {
        slug: "notes-statistics",
        title: "Notes Statistics: Sorting, Filtering, and Scheduling",
        summary:
          "Find your top-performing Notes, filter what works, and recycle winners.",
        videoId: "fda5981d9d694547aab37a0104c1dc94",
        durationSeconds: 238,
        appPath: "/notes-stats",
      },
      {
        slug: "follow-lists",
        title: "How to Use Substack Follow Lists",
        summary:
          "Curate creator lists and engage directly from one focused feed.",
        videoId: "1c04c1e987fe4ae08db558edb4a144f0",
        durationSeconds: 123,
        appPath: "/follows",
      },
      {
        slug: "auto-dms",
        title: "Automated AutoDMs for Subscriber Conversion",
        summary:
          "Set up personalized welcome DMs for new subscribers on autopilot.",
        videoId: "1e41563676d843db9155e250143f3bdd",
        durationSeconds: 205,
        appPath: "/dms",
      },
    ],
  },
  {
    id: "articles-analytics",
    title: "Articles & Analytics",
    subtitle:
      "Draft with Quill AI, push updates to Substack, track post performance, and repurpose lives.",
    lessons: [
      {
        slug: "articles-workflow",
        title: "WriteStack Articles Workflow, Drafts, and Quill AI",
        summary:
          "Manage drafts, generate thumbnails/SEO/tags, and edit articles with Quill AI.",
        videoId: "31be6ca22947406cb193e6c3915e35d3",
        durationSeconds: 317,
        appPath: "/articles",
      },
      {
        slug: "publish-to-substack",
        title: "Publish Your Edits to Substack",
        summary:
          "Push your finished WriteStack edits and images live to Substack with Update Substack.",
        videoId: "301004007cb54c4d937ccd5ccf9efde0",
        durationSeconds: 27,
        appPath: "/articles",
      },
      {
        slug: "post-statistics",
        title: "Post Statistics Overview for Newsletter Performance",
        summary:
          "Review post-level performance and see which articles drive growth.",
        videoId: "09ca755820c74bb093babf4ad0f3aa2a",
        durationSeconds: 80,
        appPath: "/posts-statistics",
      },
      {
        slug: "live-recording-to-article",
        title: "Turn a Live Recording into an Article",
        summary:
          "Repurpose a Substack Live recording into a structured newsletter post.",
        videoId: "694b2bd5a02c4d7ab77838d3fe192863",
        durationSeconds: 83,
        appPath: "/articles",
      },
    ],
  },
  {
    id: "power-user-integrations",
    title: "Power User & Integrations",
    subtitle:
      "Move faster with shortcuts and connect WriteStack to Claude and external tools.",
    lessons: [
      {
        slug: "command-palette",
        title: "Useful Shortcut (CMD/CTRL + K)",
        summary:
          "Jump anywhere in WriteStack in a second with the command palette shortcut.",
        videoId: "b17f9928bee8441ebce2063788cad27b",
        durationSeconds: 64,
        appPath: "/home",
      },
      {
        slug: "claude-integration",
        title: "Integrate WriteStack with Claude and Others",
        summary:
          "Connect WriteStack's MCP integration to Claude and other AI tools.",
        videoId: "97dcd7edb313428bb35e358579a6e034",
        durationSeconds: 177,
        appPath: "/settings#mcp",
      },
    ],
  },
];

export const allLessons: NumberedLesson[] = academySections
  .flatMap((section) =>
    section.lessons.map((lesson) => ({
      ...lesson,
      sectionId: section.id,
      sectionTitle: section.title,
    }))
  )
  .map((lesson, index) => ({ ...lesson, number: index + 1 }));

const getTotalMinutes = (lessons: Lesson[]): number =>
  Math.round(
    lessons.reduce((total, lesson) => total + lesson.durationSeconds, 0) / 60
  );

/** For example "5 lessons · ~20 min". */
export const formatLessonsMeta = (lessons: Lesson[]): string =>
  `${lessons.length} lessons · ~${getTotalMinutes(lessons)} min`;

/** For example "4:35". */
export const formatDuration = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** For example "03". */
export const formatLessonNumber = (lessonNumber: number): string =>
  String(lessonNumber).padStart(2, "0");

export const filterLessons = (
  sectionId: string | null,
  query: string
): NumberedLesson[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return allLessons.filter((lesson) => {
    if (sectionId && lesson.sectionId !== sectionId) return false;
    const text = `${lesson.title} ${lesson.summary}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
};
