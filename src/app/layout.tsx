import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://coldpay.me'),
  title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
  description:
    'Self-custodial PUT & CALL Bitcoin options, powered by DLCs. Plug into any wallet. No custody. No liquidations.',
  icons: {
    icon: '/src/app/favicon.png',
    apple: '/src/app/favicon.png',
  },
  openGraph: {
    title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
    description:
      'Self-custodial PUT & CALL Bitcoin options, powered by DLCs. Plug into any wallet. No custody. No liquidations.',
    url: 'https://coldpay.me',
    siteName: 'ColdPay',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ColdPay',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
    description:
      'Self-custodial PUT & CALL Bitcoin options, powered by DLCs. Plug into any wallet. No custody. No liquidations.',
    images: ['/og-image.png'],
  },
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
