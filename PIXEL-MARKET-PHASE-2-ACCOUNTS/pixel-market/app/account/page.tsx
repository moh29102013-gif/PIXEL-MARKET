import Link from 'next/link';
import { getCurrentUser } from '@/lib/session';
import AccountActions from './ui';
export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) return <main dir="rtl" style={{maxWidth:680,margin:'70px auto',padding:24}}><h1>حسابي</h1><p>سجّل الدخول لعرض حسابك.</p><Link href="/login">تسجيل الدخول</Link></main>;
  return <main dir="rtl" style={{maxWidth:760,margin:'60px auto',padding:24}}><h1>مرحبًا، {user.name}</h1><p>البريد: {user.email}</p><p>نوع الحساب: {user.role === 'SELLER' ? 'بائع' : user.role === 'ADMIN' ? 'إدارة' : 'مشتري'}</p><AccountActions role={user.role}/></main>;
}
