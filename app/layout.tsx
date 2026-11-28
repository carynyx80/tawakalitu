import type { Metadata } from 'next';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import './globals.css';
export const metadata: Metadata = {
  title: 'pispt — Options, without the options chain.',
  icons: { icon: '/pispt-logo.jpg' },
  description: 'One-tap options on stocks, commodities, pre-IPO names and crypto. Built on Elysium.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
