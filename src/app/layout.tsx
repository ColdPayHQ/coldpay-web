import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ColdPay — Self-custodial Bitcoin options, in your wallet.',
  description:
    'ColdPay: a DLC coordinator API that lets Bitcoin wallets offer self-custodial PUT and CALL options.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
