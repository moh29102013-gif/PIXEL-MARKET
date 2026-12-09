import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';
export async function POST() {
  const current = await getCurrentUser();
  if (!current) return NextResponse.json({ error: 'سجل الدخول أولًا.' }, { status: 401 });
  if (current.isSuspended) return NextResponse.json({ error: 'الحساب موقوف.' }, { status: 403 });
  if (current.role === 'ADMIN') return NextResponse.json({ error: 'حساب الإدارة لا يحتاج إلى التحويل.' }, { status: 400 });
  const user = await prisma.user.update({ where: { id: current.id }, data: { role: 'SELLER' }, select: { id: true, role: true } });
  return NextResponse.json({ user, message: 'تم تفعيل حساب البائع.' });
}
