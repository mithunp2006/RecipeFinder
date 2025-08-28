import App from '../App'

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 p-8 text-white shadow">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-10 h-24 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="max-w-3xl relative">
          <h1 className="text-3xl font-extrabold tracking-tight">Discover your next favorite recipe</h1>
          <p className="mt-2 text-white/85">Search quick and delicious ideas. Try keywords like “pasta”, “chicken”, or “salad”.</p>
        </div>
      </section>
      <div className="mt-6">
        <App />
      </div>
      <div className="mt-10 flex items-center gap-4">
        <h2 className="text-xl font-semibold">Explore recipes</h2>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
    </div>
  )
}
