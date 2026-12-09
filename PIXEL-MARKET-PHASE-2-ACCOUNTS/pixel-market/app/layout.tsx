import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'PIXEL MARKET | السوق الرقمي', description: 'سوق المنتجات والخدمات الرقمية.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
