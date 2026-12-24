"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { TweetEmbed } from "./tweet-embed";

interface PostContentProps {
  html: string;
}

// Pattern to match Twitter blockquote sections
const TWITTER_BLOCK_PATTERN =
  /<div[^>]*class="[^"]*"[^>]*>\s*<blockquote[^>]*class="twitter-tweet"[^>]*>[\s\S]*?<a[^>]*href="https?:\/\/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)"[^>]*>[\s\S]*?<\/blockquote>\s*<\/div>\s*(?:<script[^>]*><\/script>)?/gi;

// Alternative pattern for just the blockquote without wrapper div
const TWITTER_BLOCKQUOTE_PATTERN =
  /<blockquote[^>]*class="twitter-tweet"[^>]*>[\s\S]*?<a[^>]*href="https?:\/\/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)"[^>]*>[\s\S]*?<\/blockquote>\s*(?:<script[^>]*><\/script>)?/gi;

interface ContentSegment {
  type: "html" | "tweet";
  content: string; // HTML content or tweet ID
}

function parseContent(html: string): ContentSegment[] {
  const segments: ContentSegment[] = [];
  let lastIndex = 0;

  // Try both patterns
  const patterns = [TWITTER_BLOCK_PATTERN, TWITTER_BLOCKQUOTE_PATTERN];

  // Find all matches across both patterns
  const allMatches: { index: number; length: number; tweetId: string }[] = [];

  for (const pattern of patterns) {
    // Reset pattern
    pattern.lastIndex = 0;
    let match;
    while ((match = pattern.exec(html)) !== null) {
      allMatches.push({
        index: match.index,
        length: match[0].length,
        tweetId: match[1],
      });
    }
  }

  // Sort by index and deduplicate overlapping matches
  allMatches.sort((a, b) => a.index - b.index);
  const uniqueMatches = allMatches.filter((match, i) => {
    if (i === 0) return true;
    const prev = allMatches[i - 1];
    return match.index >= prev.index + prev.length;
  });

  for (const match of uniqueMatches) {
    // Add HTML before this match
    if (match.index > lastIndex) {
      const htmlContent = html.slice(lastIndex, match.index).trim();
      if (htmlContent) {
        segments.push({ type: "html", content: htmlContent });
      }
    }

    // Add tweet
    segments.push({ type: "tweet", content: match.tweetId });

    lastIndex = match.index + match.length;
  }

  // Add remaining HTML
  if (lastIndex < html.length) {
    const remaining = html.slice(lastIndex).trim();
    if (remaining) {
      segments.push({ type: "html", content: remaining });
    }
  }

  return segments;
}

/**
 * Plays each film while it's on screen, in the version for the current theme.
 * Nothing loads before that. With reduced motion, the still stays and the film
 * gets controls instead.
 */
function useFilms(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const films = ref.current?.querySelectorAll("video") ?? [];
    if (films.length === 0) return;

    const darkTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScreen = new Set<HTMLVideoElement>();

    const showControls = (film: HTMLVideoElement, show: boolean) => {
      film.controls = show;
      // Chrome paints a film with controls black, which would hide the still
      if (show) film.poster = film.src.replace(/\.mp4$/, ".webp");
      else film.removeAttribute("poster");
      film.ariaHidden = show ? null : "true";
    };

    const update = (film: HTMLVideoElement) => {
      if (!onScreen.has(film)) {
        film.pause();
        return;
      }
      const src = darkTheme.matches ? film.dataset.dark : film.dataset.light;
      if (src && film.getAttribute("src") !== src) film.src = src;

      showControls(film, reducedMotion.matches);
      if (reducedMotion.matches) {
        film.pause();
        return;
      }
      film.play().catch((error: DOMException) => {
        // iOS blocks autoplay in Low Power Mode
        if (error.name === "NotAllowedError") showControls(film, true);
      });
    };
    const updateAll = () => films.forEach(update);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const film = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) onScreen.add(film);
          else onScreen.delete(film);
          update(film);
        }
      },
      { threshold: 0.2 }
    );
    films.forEach((film) => observer.observe(film));
    darkTheme.addEventListener("change", updateAll);
    reducedMotion.addEventListener("change", updateAll);

    return () => {
      observer.disconnect();
      darkTheme.removeEventListener("change", updateAll);
      reducedMotion.removeEventListener("change", updateAll);
    };
  }, [ref]);
}

export function PostContent({ html }: PostContentProps) {
  const segments = useMemo(() => parseContent(html), [html]);
  const ref = useRef<HTMLDivElement>(null);
  useFilms(ref);

  return (
    <div ref={ref}>
      {segments.map((segment, index) => {
        if (segment.type === "tweet") {
          return <TweetEmbed key={`tweet-${index}`} id={segment.content} />;
        }
        return (
          <div
            key={`html-${index}`}
            dangerouslySetInnerHTML={{ __html: segment.content }}
          />
        );
      })}
    </div>
  );
}
