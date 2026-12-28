export type Lesson = {
  /** Used in the lesson's URL. Keep it stable: the WriteStack app links to it. */
  slug: string;
  title: string;
  summary: string;
  /** Loom video ID. Also the key for saved watch progress. */
  videoId: string;
  durationSeconds: number;
  /** Page in the WriteStack app where the lesson's feature lives. */
  appPath: string;
};

export type AcademySection = {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
};

export type NumberedLesson = Lesson & {
  /** 1-based position across the whole Academy. */
  number: number;
  sectionId: string;
  sectionTitle: string;
};
