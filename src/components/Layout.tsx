import { Link, Outlet } from 'react-router-dom'
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'

export function Layout() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <header className="bg-primary-700 text-white shadow">
        <div className="container-padded flex items-center justify-between py-4">
          <Link to="/" className="text-xl font-bold tracking-tight">🍳 Recipe Finder</Link>
          <nav className="hidden items-center gap-6 sm:flex">
            <Link to="/" className="text-white/90 hover:text-white">Home</Link>
            <Link to="/about" className="text-white/90 hover:text-white">About</Link>
            <Link to="/contact" className="text-white/90 hover:text-white">Contact</Link>
            <span className="h-6 w-px bg-white/30" />
            <SignedOut>
              <Link to="/login" className="text-white/90 hover:text-white">Log in</Link>
              <Link to="/signup" className="rounded-lg bg-white/15 px-3 py-1.5 text-white hover:bg-white/25">Sign up</Link>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: 'ring-2 ring-white/40' } }} />
            </SignedIn>
          </nav>
        </div>
      </header>
  <main className="container-padded py-6 flex-1">
        <Outlet />
      </main>
      <footer className="mt-10 bg-black text-white">
        <div className="container-padded py-8 text-center text-sm">© {new Date().getFullYear()} Recipe Finder • Simple, fast, and delicious.</div>
      </footer>
    </div>
  )
}
