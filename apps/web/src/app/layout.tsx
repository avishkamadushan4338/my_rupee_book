import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Rupee Book',
  description: 'Track smart. Spend wisely. Save more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
