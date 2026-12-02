import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/my-progress")({
  head: () => ({
    meta: [
      { title: "My Progress — MAANG Learn X" },
      { name: "description", content: "Track your learning progress, streaks and performance." },
    ],
  }),
  component: MyProgressPage,
});

function MyProgressPage() {
  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 max-w-7xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">My Progress</h1>
      <p className="text-muted-foreground mb-8">Your learning analytics and performance overview.</p>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {["Learning Hours", "Courses Completed", "DSA Solved", "Streak"].map((label) => (
          <div key={label} className="rounded-xl border-4 border-border bg-card p-6">
            <div className="text-sm text-muted-foreground mb-1">{label}</div>
            <div className="text-3xl font-bold">0</div>
          </div>
        ))}
      </div>
    </div>
  );
}