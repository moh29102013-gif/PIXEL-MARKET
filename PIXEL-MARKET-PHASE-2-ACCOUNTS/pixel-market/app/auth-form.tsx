'use client';
import { FormEvent, useState } from 'react';
export default function AuthForm({mode}:{mode:'login'|'register'}) {
 const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');const f=new FormData(e.currentTarget);const payload=Object.fromEntries(f.entries());try{const r=await fetch(`/api/auth/${mode==='login'?'login':'register'}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'حدث خطأ');location.href='/account';}catch(err){setError(err instanceof Error?err.message:'حدث خطأ');}finally{setBusy(false)}}
 return <form onSubmit={submit} style={{display:'grid',gap:14,maxWidth:440}}>{mode==='register'&&<label>الاسم<input name="name" required minLength={2} maxLength={70}/></label>}<label>البريد الإلكتروني<input name="email" type="email" required autoComplete="email"/></label><label>كلمة المرور<input name="password" type="password" required minLength={mode==='register'?10:1} autoComplete={mode==='login'?'current-password':'new-password'}/></label><button disabled={busy}>{busy?'جارٍ التنفيذ...':mode==='login'?'تسجيل الدخول':'إنشاء حساب'}</button>{error&&<p role="alert" style={{color:'#b42318'}}>{error}</p>}</form>
}
