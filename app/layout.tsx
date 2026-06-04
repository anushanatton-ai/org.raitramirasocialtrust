import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Raita Mitra Social Trust (R) | Hubballi, Karnataka',
  description: 'The official digital portal of Raita Mitra Social Trust (R). Empowering marginal farmers, women cooperatives, and rural youth through AI skill training, climate-smart agriculture, and healthcare systems.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-slate-50/50 text-slate-800 min-h-screen antialiased flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
