import type { Metadata } from 'next';
import './globals.scss';
import "antd/dist/reset.css";
import Providers from '@/app/providers';
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Montserrat, Open_Sans } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['400', '600', '700', '900'],
});

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Weather App',
  description: 'Weather in your selected cities',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        <AntdRegistry>
          <Providers>
            {children}
          </Providers>
        </AntdRegistry>
      </body>
    </html>
  );
}