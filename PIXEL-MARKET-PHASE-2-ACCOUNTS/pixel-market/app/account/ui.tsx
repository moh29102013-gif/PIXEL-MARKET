'use client';
import { useState } from 'react';
export default function AccountActions({role}:{role:string}) {
 const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);
 async function becomeSeller(){setBusy(true);setMessage('');try{const r=await fetch('/api/account/seller',{method:'POST'});const d=await r.json();setMessage(d.message||d.error);if(r.ok)location.reload();}catch{setMessage('تعذر الاتصال بالخادم.')}finally{setBusy(false)}}
 async function logout(){await fetch('/api/auth/logout',{method:'POST'});location.href='/';}
 return <section style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:24}}>{role==='BUYER'&&<button disabled={busy} onClick={becomeSeller}>{busy?'جارٍ التفعيل...':'التحويل إلى حساب بائع'}</button>}<button onClick={logout}>تسجيل الخروج</button>{message&&<p role="status">{message}</p>}</section>
}
