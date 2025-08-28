import { useState } from 'react'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setTimeout(() => setSent(true), 300)
  }

  if (sent) {
    return <div className="mx-auto max-w-2xl rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">Thanks! We’ll get back to you soon.</div>
  }

  return (
    <div className="grid items-stretch gap-8 md:grid-cols-2">
      <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 p-8 text-white shadow">
        <h2 className="text-2xl font-bold">We’d love to hear from you</h2>
        <p className="mt-2 text-white/80">Questions, feedback, or collaboration ideas? Send us a message and we’ll respond shortly.</p>
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold">Contact us</h1>
        <div>
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Message</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} rows={6} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none" required />
        </div>
        <button type="submit" className="rounded-lg bg-primary-700 px-4 py-2 font-medium text-white hover:bg-primary-800">Send</button>
      </form>
    </div>
  )
}
