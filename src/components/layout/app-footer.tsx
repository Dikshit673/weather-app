export function AppFooter() {
  return (
    <footer className="border-t border-border bg-background/60 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
        <p>SkyPulse Weather &mdash; Powered by OpenWeatherMap API</p>
        <p>Built with Vite, React Compiler, TanStack Router &amp; Query</p>
      </div>
    </footer>
  );
}
