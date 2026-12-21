import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/plans")({
  head: () =>
    pageHead(
      "Plans | TypingGhost",
      "Explore free typing practice and the proposed TypingGhost Pro and team plans.",
    ),
  component: PlansPage,
});

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "always",
    status: "Available now",
    features: [
      "All 50 guided lessons",
      "Code, prompt and workplace practice",
      "Local progress and result cards",
    ],
  },
  {
    name: "Pro",
    price: "$6",
    period: "per month proposed",
    status: "Planned",
    features: [
      "Custom practice plans and saved collections",
      "Long-term reports and optional sync",
      "Personal goal schedules",
    ],
  },
  {
    name: "Teams",
    price: "$3",
    period: "per seat/month proposed",
    status: "Pilot planned",
    features: [
      "Group assignments and reporting",
      "Instructor progress views",
      "School and workplace pilots",
    ],
  },
];

function PlansPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-medium text-primary">Plans</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">Free to learn</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The course and practice studio are free today. Pro and team prices are proposed for future
        optional services. Checkout is not available yet.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <section key={plan.name} className="panel flex flex-col gap-4 p-6">
            <div>
              <p className="text-xs font-semibold text-primary">{plan.status}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">{plan.name}</h2>
            </div>
            <p>
              <span className="font-display text-3xl font-bold">{plan.price}</span>{" "}
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            {plan.name === "Free" ? (
              <Button asChild className="mt-auto">
                <Link to="/studio" search={{ track: "daily" }}>
                  Open free studio
                </Link>
              </Button>
            ) : (
              <p className="mt-auto text-sm text-muted-foreground">Future offering</p>
            )}
          </section>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Your current progress stays in your browser. Verified assessments and shared reporting
        require separate services before launch.
      </p>
    </div>
  );
}
