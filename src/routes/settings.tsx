import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — MAANG Learn X" },
      { name: "description", content: "Account and preferences." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 max-w-7xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Settings</h1>
      <p className="text-muted-foreground mb-8">Account and preferences.</p>
      <div className="rounded-xl border-4 border-border bg-card p-6 max-w-2xl">
        <div className="text-sm text-muted-foreground">Settings panel coming soon.</div>
      </div>
    </div>
  );
}