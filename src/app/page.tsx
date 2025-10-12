
import { redirect } from 'next/navigation';

export default async function Home() {
  // Always redirect to login page to ensure language selection is presented.
  // The login page will handle redirecting already-logged-in users after language/role selection.
  redirect('/login');
}
