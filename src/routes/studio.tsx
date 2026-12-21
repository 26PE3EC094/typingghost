import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import ResultsPanel from "@/components/ResultsPanel";
import TypingSurface from "@/components/TypingSurface";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useProfile";
import { useTypingSession } from "@/hooks/useTypingSession";
import {
  dailyPractice,
  isTrackId,
  personalPractice,
  TRACKS,
  type TrackId,
} from "@/lib/learning-path";
import { recordSession, type ProfileState } from "@/lib/profile";
import { pageHead } from "@/lib/seo";
import { round } from "@/lib/typing";

export const Route = createFileRoute("/studio")({
  head: () =>
    pageHead(
      "Practice Studio | TypingGhost",
      "Practise code, AI prompts, workplace writing and personal weak keys with free, untimed exercises.",
    ),
  validateSearch: (search: Record<string, unknown>): { track?: TrackId } => ({
    track: isTrackId(search["track"]) ? search["track"] : "daily",
  }),
  component: StudioPage,
});

function StudioPage() {
  const { profile, ready, update } = useProfile();
  const { track: selectedTrack } = Route.useSearch();
  const track = selectedTrack ?? "daily";
  const navigate = Route.useNavigate();
  const [roundId, setRoundId] = useState(0);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-sm font-medium text-primary">Practice studio</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Practise for real work
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Choose a short warm-up and a practical task. All tracks are free, untimed and saved on
          this device.
        </p>
      </header>
      <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label="Practice tracks">
        {TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={track === item.id}
            onClick={() => {
              setRoundId(0);
              void navigate({ search: { track: item.id } });
            }}
            className={`rounded-xl border p-4 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${track === item.id ? "border-primary bg-accent/30" : "border-border bg-surface hover:bg-secondary"}`}
          >
            <span className="block font-semibold">{item.label}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{item.description}</span>
          </button>
        ))}
      </div>
      {ready ? (
        <StudioRun
          key={track + roundId}
          track={track}
          profile={profile}
          update={update}
          onAgain={() => setRoundId((n) => n + 1)}
        />
      ) : (
        <p className="mt-6 text-muted-foreground">Loading your local practice history…</p>
      )}
      <p className="mt-6 text-sm text-muted-foreground">
        Need a guided introduction?{" "}
        <Link to="/learn" className="text-primary underline">
          Explore the 50-lesson course
        </Link>
        .
      </p>
    </div>
  );
}

function StudioRun({
  track,
  profile,
  update,
  onAgain,
}: {
  track: TrackId;
  profile: ProfileState;
  update: ReturnType<typeof useProfile>["update"];
  onAgain: () => void;
}) {
  // Freeze the recommendation for this run as results update the local profile.
  const [plan] = useState(() => {
    const item = TRACKS.find((entry) => entry.id === track)!;
    if (track === "daily") return { ...item, ...dailyPractice(profile) };
    if (track !== "adaptive") return { ...item, note: "" };
    const personal = personalPractice(profile);
    return {
      ...item,
      warmup: personal.warmup + " " + personal.drill,
      text: personal.transfer,
      note: personal.hasHistory
        ? "Focus keys from your saved history " + personal.focus.join(" ").toUpperCase()
        : "No weak-key history yet. Start with F and J.",
    };
  });
  const [step, setStep] = useState<0 | 1>(0);
  const target = step === 0 ? plan.warmup : plan.text;
  const session = useTypingSession({
    target,
    onComplete: (run) =>
      update((current) =>
        recordSession(current, {
          mode: "practice",
          label: plan.label + (step === 0 ? " · Warm-up" : " · Task"),
          stats: run.stats,
          errors: run.errors,
          hits: run.hits,
          wordAttempts: run.wordAttempts,
        }),
      ),
  });
  return (
    <section className="panel mt-6 space-y-4 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm text-primary">
            {plan.label} · Step {step + 1} of 2
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            {step === 0 ? "Warm-up" : "Applied task"}
          </h2>
        </div>
        <Button variant="outline" size="sm" onClick={session.reset}>
          <RotateCcw aria-hidden="true" /> Restart
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        {plan.note ||
          (step === 0
            ? "Read the pattern first, then type it at a comfortable pace."
            : plan.description)}
      </p>
      {session.done ? (
        <ResultsPanel
          title={step === 0 ? "Warm-up complete" : "Task complete"}
          stats={session.stats}
          samples={session.samples}
          errors={session.errors}
          target={target}
          typed={session.value}
          actions={
            step === 0 ? (
              <Button
                onClick={() => {
                  session.reset();
                  setStep(1);
                }}
              >
                Start task <ArrowRight aria-hidden="true" />
              </Button>
            ) : (
              <Button onClick={onAgain}>
                Practise again <RotateCcw aria-hidden="true" />
              </Button>
            )
          }
        />
      ) : (
        <>
          <p className="text-sm tabular-nums text-muted-foreground">
            {round(session.stats.netWpm)} WPM ·{" "}
            {session.value ? round(session.stats.realAccuracy) : 100}% accuracy ·{" "}
            {Math.round(session.progress)}% complete
          </p>
          <TypingSurface target={target} session={session} size="lg" windowSize={400} />
          <p className="text-xs text-muted-foreground">
            Accuracy helps you spot patterns. WPM is information, and there is no pass score.
          </p>
        </>
      )}
    </section>
  );
}
