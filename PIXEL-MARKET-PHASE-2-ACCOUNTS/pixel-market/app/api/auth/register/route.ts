import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');
    if (name.length < 2 || name.length > 70) return NextResponse.json({ error: 'الاسم يجب أن يكون بين حرفين و70 حرفًا.' }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'أدخل بريدًا إلكترونيًا صحيحًا.' }, { status: 400 });
    if (password.length < 10 || password.length > 72) return NextResponse.json({ error: 'كلمة المرور يجب أن تكون 10 أحرف على الأقل.' }, { status: 400 });
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: 'هذا البريد مسجل بالفعل.' }, { status: 409 });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { name, email, passwordHash, role: 'BUYER' }, select: { id: true, name: true, email: true, role: true } });
    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (e) {
    console.error('register failed', e);
    return NextResponse.json({ error: 'تعذر إنشاء الحساب. تأكد من إعداد قاعدة البيانات.' }, { status: 500 });
  }
}
