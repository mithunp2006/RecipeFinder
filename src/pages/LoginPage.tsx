import { SignIn } from '@clerk/clerk-react'

export function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <SignIn routing="path" path="/login" signUpUrl="/signup" appearance={{ variables: { colorPrimary: '#f97316' } }} />
    </div>
  )
}
