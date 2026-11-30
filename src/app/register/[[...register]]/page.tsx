import { SignUp } from '@clerk/nextjs';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <SignUp path="/register" signInUrl="/login" fallbackRedirectUrl="/dashboard" />
    </div>
  );
}
