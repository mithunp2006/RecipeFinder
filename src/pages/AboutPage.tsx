export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">About Recipe Finder</h1>
      <p className="mt-3 text-slate-700">Recipe Finder helps you discover delicious recipes fast. It’s built with React + TypeScript, styled with Tailwind, and uses a mock API for quick iteration. Authentication is powered by Clerk (optional for browsing).</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Key features</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">
            <li>Search with pagination</li>
            <li>Reusable cards & detail views</li>
            <li>Responsive, accessible UI</li>
            <li>Optional login for extra perks</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Tech stack</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">
            <li>React + TypeScript + Vite</li>
            <li>Tailwind CSS (orange theme)</li>
            <li>json-server (mock API)</li>
            <li>Clerk authentication</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
