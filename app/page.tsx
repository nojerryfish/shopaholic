export default function Page() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center gap-6 p-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Welcome
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-prose">
          Hello, Next.js + Tailwind!
        </p>
      </div>
    </main>
  );
}
