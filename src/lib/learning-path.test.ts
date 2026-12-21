import { describe, expect, it } from "vitest";
import { LESSONS } from "./typing-content";
import { defaultProfile } from "./profile";
import {
  dailyPractice,
  isTrackId,
  personalPractice,
  reviewSuggestions,
  TRACKS,
} from "./learning-path";

describe("authored lesson practice", () => {
  it("provides 30 key pairs in lessons 1–4 and at least 75 words in every later lesson", () => {
    for (const lesson of LESSONS) {
      const activities = lesson.activities.filter((activity) => activity.kind !== "review");
      const count = activities.reduce(
        (total, activity) =>
          total +
          (activity.groupSize
            ? activity.text.length / activity.groupSize
            : activity.text.trim().split(/\s+/).length),
        0,
      );
      if (lesson.level <= 4) {
        expect(activities.every((activity) => activity.groupSize === 2)).toBe(true);
        expect(count, lesson.id).toBe(30);
      } else {
        expect(count, lesson.id).toBeGreaterThanOrEqual(75);
        const words = activities.flatMap((activity) =>
          activity.text
            .trim()
            .split(/\s+/)
            .filter((word) => /[a-z]/i.test(word)),
        );
        expect(words.length, lesson.id).toBeGreaterThanOrEqual(75);
      }
    }
  });

  it("keeps each character within the keys introduced so far", () => {
    const learned = new Set<string>();
    for (const lesson of LESSONS) {
      for (const key of lesson.targetKeys) {
        if (key === "all") for (const letter of "abcdefghijklmnopqrstuvwxyz") learned.add(letter);
        else if (key === "shift")
          for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") learned.add(letter);
        else for (const character of key) learned.add(character);
      }
      for (const activity of lesson.activities) {
        for (const character of activity.text) {
          expect(learned.has(character), lesson.id + " uses " + character).toBe(true);
        }
      }
    }
  });
});

describe("learning recommendations", () => {
  it("provides a useful fallback and uses local weak keys when available", () => {
    const profile = defaultProfile();
    expect(personalPractice(profile).focus).toEqual(["f", "j"]);
    expect(personalPractice(profile).hasHistory).toBe(false);
    profile.keyStats = { q: { hits: 6, misses: 4 }, e: { hits: 10, misses: 1 } };
    expect(personalPractice(profile).focus).toEqual(["q", "e"]);
    expect(personalPractice(profile).drill).toContain("query");
  });

  it("recommends completed lessons without changing progress", () => {
    const profile = defaultProfile();
    const id = LESSONS[0]!.id;
    const now = 1_800_000_000_000;
    profile.completedLessons = [id];
    profile.lessonProgress[id] = { completedActivities: 3, lastPracticedAt: now - 4 * 86_400_000 };
    const result = reviewSuggestions(profile, now);
    expect(result[0]).toMatchObject({ interval: 3, due: true });
    expect(profile.completedLessons).toEqual([id]);
  });

  it("accepts only known practice tracks", () => {
    expect(TRACKS.every((track) => isTrackId(track.id))).toBe(true);
    expect(isTrackId("unknown")).toBe(false);
  });

  it("rotates daily tasks while retaining a personal warm-up", () => {
    const profile = defaultProfile();
    const first = dailyPractice(profile, 86_400_000);
    const next = dailyPractice(profile, 2 * 86_400_000);
    expect(first.text).not.toBe(next.text);
    expect(first.warmup).toBe(next.warmup);
  });
});
