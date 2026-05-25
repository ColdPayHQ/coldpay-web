import type { Metadata } from 'next';
import './globals.css';

const description =
  'ColdPay is an API service that lets any Bitcoin wallet offer a liquid market for PUT and CALL options, respecting privacy and without taking custody of user funds.';

export const metadata: Metadata = {
  metadataBase: new URL('https://coldpay.me'),
  title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
  description,
  icons: {
    icon: '/og-image.png',
    apple: '/og-image.png',
  },
  openGraph: {
    title: 'ColdPay: Self-custodial Bitcoin options, in your wallet.',
    description,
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
    description,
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
