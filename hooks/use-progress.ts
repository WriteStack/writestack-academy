"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "writestack-academy-progress";
const PROGRESS_CHANGE_EVENT = "writestack-academy-progress-change";

type EpisodeProgress = {
  watched: boolean;
  watchedAt: string | null;
};

type CourseProgress = Record<string, EpisodeProgress>;

// Keeps progress for the visit when localStorage is blocked or full.
let unsavedProgress: string | null = null;

const readStoredProgress = (): string => {
  if (unsavedProgress !== null) return unsavedProgress;

  try {
    return localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
};

const getServerProgress = (): string => "{}";

const parseProgress = (stored: string): CourseProgress => {
  try {
    const parsed: unknown = JSON.parse(stored);
    return parsed && typeof parsed === "object"
      ? (parsed as CourseProgress)
      : {};
  } catch {
    return {};
  }
};

const subscribeToProgress = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(PROGRESS_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(PROGRESS_CHANGE_EVENT, onChange);
  };
};

const saveWatched = (videoId: string, watched: boolean): void => {
  const updated = JSON.stringify({
    ...parseProgress(readStoredProgress()),
    [videoId]: {
      watched,
      watchedAt: watched ? new Date().toISOString() : null,
    },
  });

  try {
    localStorage.setItem(STORAGE_KEY, updated);
    unsavedProgress = null;
  } catch {
    unsavedProgress = updated;
  }
  window.dispatchEvent(new Event(PROGRESS_CHANGE_EVENT));
};

export const useProgress = () => {
  const storedProgress = useSyncExternalStore(
    subscribeToProgress,
    readStoredProgress,
    getServerProgress
  );
  const progress = useMemo(
    () => parseProgress(storedProgress),
    [storedProgress]
  );

  const isWatched = useCallback(
    (videoId: string): boolean => progress[videoId]?.watched ?? false,
    [progress]
  );

  const markAsWatched = useCallback((videoId: string) => {
    saveWatched(videoId, true);
  }, []);

  const toggleWatched = useCallback(
    (videoId: string) => {
      saveWatched(videoId, !isWatched(videoId));
    },
    [isWatched]
  );

  return { progress, isWatched, markAsWatched, toggleWatched };
};
