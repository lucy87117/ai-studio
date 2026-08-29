import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'BootstrapStudio - Design with Confidence',
  description: 'Build responsive, mobile-first projects on the web with the world’s most popular front-end open source toolkit.',
  openGraph: {
    title: 'BootstrapStudio - Design with Confidence',
    description: 'Build responsive, mobile-first projects on the web with the world’s most popular front-end open source toolkit.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BootstrapStudio - Design with Confidence',
    description: 'Build responsive, mobile-first projects on the web with the world’s most popular front-end open source toolkit.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
