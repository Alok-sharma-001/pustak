import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'BookLoop | Community-Powered Book Exchange, Rental & Learning Marketplace',
  description:
    'Affordable academic and literature access for students across India. Swap physical textbooks through barter, rent for semester needs, or buy and sell second-hand books safely.',
  keywords: [
    'book exchange',
    'textbook rental India',
    'NEET books second hand',
    'JEE physics barter',
    'UPSC Laxmikanth rent',
    'used college books',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col bg-ivory text-charcoal font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
