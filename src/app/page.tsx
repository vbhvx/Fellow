import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { COOKIE_NAME, verifySessionToken } from '@/server/auth/session';
import { cookies } from 'next/headers';

export default async function HomePage() {
  const { userId } = await auth();
  if (userId) redirect('/dashboard');

  const token = cookies().get(COOKIE_NAME)?.value;
  if (token && (await verifySessionToken(token))) redirect('/dashboard');

  redirect('/landing.html');
}
