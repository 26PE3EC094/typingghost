import type { ProfileState } from "./profile";
import { weakestKeys } from "./profile";
import { LESSONS, type LessonActivity } from "./typing-content";

export const TRACKS = [
  {
    id: "daily",
    label: "Daily session",
    description: "A short warm-up and a useful task for today.",
    warmup: "calm hands steady pace",
    text: "Read the next task before you begin. Write a clear note about the work ahead. Check the details, pause when needed, and continue at a comfortable pace.",
  },
  {
    id: "code",
    label: "Code",
    description: "Practise punctuation and readable code identifiers.",
    warmup: 'user_id file_name "score" ( )',
    text: 'const user_id = 42;\nconst file_name = "notes";\nconsole.log(user_id);\nconsole.log(file_name);',
  },
  {
    id: "prompt",
    label: "AI prompts",
    description: "Write clear instructions for an AI assistant.",
    warmup: "Goal: Context: Format: Review:",
    text: "Goal: Summarize the meeting notes. Context: The team needs a short update. Format: Three bullets with owners and dates. Review: Flag any details that need confirmation.",
  },
  {
    id: "work",
    label: "Work and study",
    description: "Practise messages, handoffs, and study notes.",
    warmup: "Hi team, Next steps: Thank you.",
    text: "Hi team, the draft is ready for review. Please add your comments before Thursday. I will collect the feedback and share the revised version at our next meeting. Thank you for your help.",
  },
  {
    id: "adaptive",
    label: "Personal keys",
    description: "Focus on keys suggested by your local practice history.",
    warmup: "",
    text: "",
  },
] as const;

export type TrackId = (typeof TRACKS)[number]["id"];
export function isTrackId(value: unknown): value is TrackId {
  return TRACKS.some((track) => track.id === value);
}

const KEY_WORDS: Record<string, string[]> = {
  a: ["plan", "draft", "task", "share"],
  b: ["brief", "build", "before", "table"],
  c: ["clear", "check", "course", "focus"],
  d: ["draft", "detail", "review", "today"],
  e: ["clear", "review", "team", "next"],
  f: ["file", "focus", "draft", "shift"],
  g: ["group", "drafting", "begin", "again"],
  h: ["share", "change", "check", "theory"],
  i: ["write", "file", "review", "time"],
  j: ["join", "project", "adjust", "subject"],
  k: ["check", "task", "work", "keep"],
  l: ["plan", "clear", "local", "table"],
  m: ["meeting", "team", "message", "time"],
  n: ["note", "plan", "next", "send"],
  o: ["note", "work", "focus", "group"],
  p: ["plan", "update", "copy", "help"],
  q: ["query", "quick", "request", "queue"],
  r: ["review", "draft", "reply", "read"],
  s: ["share", "task", "session", "notes"],
  t: ["team", "next", "draft", "time"],
  u: ["update", "review", "group", "useful"],
  v: ["review", "version", "draft", "verify"],
  w: ["work", "write", "new", "review"],
  x: ["next", "text", "example", "extra"],
  y: ["your", "day", "ready", "reply"],
  z: ["size", "zone", "organize", "finalize"],
};
export function personalPractice(profile: ProfileState) {
  const keys = weakestKeys(profile, 120)
    .map((item) => item.key)
    .filter((key) => /^[a-z]$/.test(key))
    .slice(0, 3);
  const focus = keys.length ? keys : ["f", "j"];
  const words = Array.from(new Set(focus.flatMap((key) => KEY_WORDS[key] ?? [])));
  const warmup = focus.map((key) => key + key).join(" ");
  const drill = words.join(" ");
  const transfer =
    "Review the next task, write a clear note, and share the update with the team. Check each word at a comfortable pace.";
  return { focus, warmup, drill, transfer, hasHistory: keys.length > 0 };
}

export function dailyPractice(profile: ProfileState, now = Date.now()) {
  const personal = personalPractice(profile);
  const tasks = TRACKS.filter((track) => ["code", "prompt", "work"].includes(track.id));
  const task = tasks[Math.floor(now / 86_400_000) % tasks.length]!;
  return {
    warmup: personal.warmup + " " + personal.drill,
    text: task.text,
    note: personal.hasHistory
      ? `Focus keys ${personal.focus.join(" ").toUpperCase()}. Today’s task is ${task.label}.`
      : `Start with F and J. Today’s task is ${task.label}.`,
  };
}

export function reviewSuggestions(profile: ProfileState, now = Date.now()) {
  const weak = weakestKeys(profile, 3).map((item) => item.key);
  const day = 86_400_000;
  return profile.completedLessons
    .flatMap((id) => {
      const lesson = LESSONS.find((item) => item.id === id);
      if (!lesson) return [];
      const at =
        profile.lessonProgress[id]?.lastPracticedAt ||
        [...profile.sessions].reverse().find((session) => session.lessonId === id)?.at;
      if (!at) return [];
      const elapsed = Math.max(0, now - at);
      const interval = elapsed >= 7 * day ? 7 : elapsed >= 3 * day ? 3 : 1;
      const relevant = weak.some((key) =>
        lesson.activities.some((activity: LessonActivity) =>
          activity.text.toLowerCase().includes(key),
        ),
      );
      return [{ lesson, interval, due: elapsed >= interval * day, relevant, at }];
    })
    .sort(
      (a, b) =>
        Number(b.due) - Number(a.due) || Number(b.relevant) - Number(a.relevant) || a.at - b.at,
    )
    .slice(0, 3);
}
