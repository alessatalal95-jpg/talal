import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  title: 'Kuwait Quiz — اختبار الكويت',
  description: "Test your knowledge of Kuwait's rich history, traditions, and culture",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-kw-dark text-kw-sand font-cinzel">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
