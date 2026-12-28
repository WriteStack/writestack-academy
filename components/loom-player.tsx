"use client";

import { useEffect, useRef } from "react";

type LoomPlayerProps = {
  videoId: string;
  title: string;
  onNearlyFinished: (videoId: string) => void;
};

type PlayerMessage = {
  context?: string;
  event?: string;
  value?: { seconds?: number; duration?: number };
};

const LOOM_ORIGIN = "https://www.loom.com";
const PLAYER_CONTEXT = "player.js";
const NEARLY_FINISHED_RATIO = 0.9;
const EMBED_PARAMS = new URLSearchParams({
  autoplay: "1",
  hideEmbedTopBar: "true",
  hide_owner: "true",
  hide_share: "true",
  hide_title: "true",
}).toString();

/** Loom follows the player.js protocol, which sends messages as JSON strings. */
const parsePlayerMessage = (data: unknown): PlayerMessage | null => {
  if (typeof data !== "string") return null;

  try {
    const message = JSON.parse(data) as PlayerMessage | null;
    return message?.context === PLAYER_CONTEXT ? message : null;
  } catch {
    return null;
  }
};

const isNearlyFinished = ({ event, value }: PlayerMessage): boolean => {
  if (event === "ended") return true;
  if (event !== "timeupdate" || !value?.seconds || !value.duration) {
    return false;
  }
  return value.seconds / value.duration >= NEARLY_FINISHED_RATIO;
};

export const LoomPlayer = ({
  videoId,
  title,
  onNearlyFinished,
}: LoomPlayerProps) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let hasReported = false;

    const handleMessage = (event: MessageEvent) => {
      const playerWindow = iframeRef.current?.contentWindow;
      if (!playerWindow || event.source !== playerWindow) return;
      if (event.origin !== LOOM_ORIGIN) return;

      const message = parsePlayerMessage(event.data);
      if (!message) return;

      if (message.event === "ready") {
        ["timeupdate", "ended"].forEach((eventName) => {
          playerWindow.postMessage(
            JSON.stringify({
              context: PLAYER_CONTEXT,
              method: "addEventListener",
              value: eventName,
              listener: eventName,
            }),
            LOOM_ORIGIN
          );
        });
        return;
      }

      if (hasReported || !isNearlyFinished(message)) return;
      hasReported = true;
      onNearlyFinished(videoId);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [videoId, onNearlyFinished]);

  // Loom takes keyboard focus once after it loads, which would stop Esc and Tab
  // from reaching the dialog. Later moves into the player are the viewer's own.
  useEffect(() => {
    let lastFocused = document.activeElement;
    let hasRestored = false;

    const handleFocusOut = ({ target }: FocusEvent) => {
      if (target instanceof HTMLElement && target !== iframeRef.current) {
        lastFocused = target;
      }
    };

    const handleWindowBlur = () => {
      if (hasRestored || document.activeElement !== iframeRef.current) return;
      hasRestored = true;
      window.setTimeout(() => {
        if (lastFocused instanceof HTMLElement) {
          lastFocused.focus({ preventScroll: true });
        }
      });
    };

    document.addEventListener("focusout", handleFocusOut);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      document.removeEventListener("focusout", handleFocusOut);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [videoId]);

  // When the player is at least 600px wide, Loom puts a 56px reaction bar under
  // the video. The padding makes room for it, so the video keeps its full width.
  return (
    <div className="@container w-full shrink-0">
      <div className="relative box-content aspect-video overflow-hidden rounded-lg bg-black @min-[600px]:pb-14">
        <iframe
          key={videoId}
          ref={iframeRef}
          src={`${LOOM_ORIGIN}/embed/${videoId}?${EMBED_PARAMS}`}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          title={title}
        />
      </div>
    </div>
  );
};
