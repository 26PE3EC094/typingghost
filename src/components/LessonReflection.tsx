import { useState } from "react";
import { storage } from "@/lib/storage";
import { Button } from "@/components/ui/button";

type Reflection = { strength: string; next: string };
const KEY = "typingghost.reflection.v1";
export default function LessonReflection() {
  const [draft, setDraft] = useState<Reflection>(
    () => storage.read<Reflection>(KEY) ?? { strength: "", next: "" },
  );
  const [status, setStatus] = useState("");
  return (
    <section className="panel space-y-4 p-5" aria-labelledby="reflection-heading">
      <div>
        <h2 id="reflection-heading" className="font-display text-xl font-semibold">
          Your optional reflection
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Write in your own words. This is optional and does not affect completion.
        </p>
      </div>
      <label className="block space-y-1 text-sm font-medium">
        What feels easier now?
        <textarea
          className="block min-h-20 w-full rounded-lg border border-input bg-background p-3 font-normal"
          maxLength={500}
          value={draft.strength}
          onChange={(e) => {
            setDraft({ ...draft, strength: e.target.value });
            setStatus("");
          }}
        />
      </label>
      <label className="block space-y-1 text-sm font-medium">
        What would you like to practise next?
        <textarea
          className="block min-h-20 w-full rounded-lg border border-input bg-background p-3 font-normal"
          maxLength={500}
          value={draft.next}
          onChange={(e) => {
            setDraft({ ...draft, next: e.target.value });
            setStatus("");
          }}
        />
      </label>
      <Button
        variant="outline"
        onClick={() =>
          setStatus(
            storage.write(KEY, draft)
              ? "Reflection saved on this device."
              : "This browser could not save your reflection.",
          )
        }
      >
        Save reflection
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </section>
  );
}
