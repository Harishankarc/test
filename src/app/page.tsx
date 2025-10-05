import { redirect } from 'next/navigation';
import { getUserRole } from '@/lib/auth';

export default async function Home() {
  const role = await getUserRole();
  if (role) {
    if (role === 'public_user') {
      redirect('/home');
    } else {
      redirect('/dashboard');
    }
  }
  redirect('/login');
}
