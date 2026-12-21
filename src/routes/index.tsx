import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import TypingSurface from "@/components/TypingSurface";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useProfile";
import { useTypingSession } from "@/hooks/useTypingSession";
import { nextLesson, streakDays, weakestKeys, averageOf } from "@/lib/profile";
import { pageHead } from "@/lib/seo";
import { LESSONS } from "@/lib/typing-content";
import { TRACKS } from "@/lib/learning-path";
import { round } from "@/lib/typing";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "TypingGhost - Improve Your Typing",
      "Build touch-typing skills with 50 guided lessons, free practice for code, AI prompts and work, and private progress tracking.",
    ),
  component: HomePage,
});

const SAMPLE =
  "Type a short sample at your pace. Keep your hands light and let each key guide the next word today.";

function QuickTypingPreview() {
  const session = useTypingSession({ target: SAMPLE });
  return (
    <section className="space-y-3" aria-label="Quick typing sample">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold">Try a quick sample</h2>
        <span className="text-xs text-muted-foreground">Untimed · No account</span>
      </div>
      {session.done ? (
        <div className="panel flex flex-wrap items-center justify-between gap-3 p-5">
          <p role="status">
            {round(session.stats.netWpm)} WPM · {round(session.stats.realAccuracy, 1)}% accuracy
          </p>
          <Button variant="outline" onClick={session.reset}>
            <RotateCcw /> Try again
          </Button>
        </div>
      ) : (
        <TypingSurface
          target={SAMPLE}
          session={session}
          size="lg"
          autoFocus={false}
          hint="Click here or use Tab to start typing."
        />
      )}
    </section>
  );
}

function HomePage() {
  const { profile, ready } = useProfile();
  const upcoming = nextLesson(profile) ?? LESSONS[0]!;
  const history = ready && profile.sessions.length > 0;
  const recent = profile.sessions.slice(-5);
  const weak = weakestKeys(profile, 3);
  return (
    <div>
      <section className="hero-glow border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-9 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-primary">
              Free typing coach · Desktop and laptop
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
              Improve your typing, one useful session at a time.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Learn touch typing, practise the keys you miss, and use your skills for code, AI
              prompts and everyday work. Your progress stays on this device.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/studio" search={{ track: "daily" }}>
                  <Sparkles aria-hidden="true" /> Start daily practice{" "}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/learn/$lessonId" params={{ lessonId: upcoming.id }}>
                  {history ? "Continue learning" : "Start the course"}
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              50 self-paced lessons · No sign-up · No speed gates
            </p>
          </div>
          <QuickTypingPreview />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-labelledby="choose-path">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-primary">Choose your focus</p>
            <h2 id="choose-path" className="mt-1 font-display text-2xl font-bold">
              Practice for your day
            </h2>
          </div>
          {history && (
            <Link to="/progress" className="text-sm font-medium text-primary underline">
              View progress
            </Link>
          )}
        </div>
        {history && (
          <p className="mt-3 text-sm text-muted-foreground">
            {streakDays(profile)} day streak ·{" "}
            {Math.round(averageOf(recent.map((s) => s.accuracy)))}% recent accuracy
            {weak.length ? " · Focus keys " + weak.map((k) => k.key.toUpperCase()).join(", ") : ""}
          </p>
        )}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.filter((track) => track.id !== "daily").map((track) => (
            <Link
              key={track.id}
              to="/studio"
              search={{ track: track.id }}
              className="panel p-5 transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="font-display text-lg font-semibold">{track.label}</span>
              <span className="mt-2 block text-sm text-muted-foreground">{track.description}</span>
              <span className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                Open practice <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { to: "/learn", title: "Guided course", detail: "Explore all 50 lessons." },
            { to: "/test", title: "Typing test", detail: "Measure WPM and accuracy." },
            { to: "/progress", title: "Progress", detail: "Review your local practice history." },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-xl border border-border p-4 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{item.detail}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
