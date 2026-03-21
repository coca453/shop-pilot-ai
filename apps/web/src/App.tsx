export function App() {
  return (
    <main className="min-h-dvh bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">ShopPilot AI</h1>
        <p className="mt-3 text-zinc-300">
          Web app corriendo con Vite + React + TypeScript + Tailwind.
        </p>
        <div className="mt-8 flex gap-3">
          <a
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-950"
            href="#"
          >
            Ir al dashboard
          </a>
          <button
            className="rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-100"
            type="button"
          >
            Conectar Shopify
          </button>
        </div>
      </div>
    </main>
  );
}
