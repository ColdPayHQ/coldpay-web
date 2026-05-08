import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
  description:
    'Self-custodial PUT & CALL Bitcoin options, powered by DLCs. Plug into any wallet. No custody. No liquidations.',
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
