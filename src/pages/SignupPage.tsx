import { SignUp } from '@clerk/clerk-react'

export function SignupPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <SignUp routing="path" path="/signup" signInUrl="/login" appearance={{ variables: { colorPrimary: '#f97316' } }} />
    </div>
  )
}
