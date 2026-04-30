import type { Metadata } from 'next';
import Script from 'next/script';
import '@/styles/globals.css';
import { GA_ID } from '@/lib/gtag';
import config from '@/data/constants.json';

export const metadata: Metadata = {
  title: config.site.title,
  description: config.site.description,
  authors: [{ name: config.site.author }],
  keywords: [
    'Python Developer',
    'Django Developer',
    'FastAPI',
    'Backend Development',
    'AI/ML',
    'Full Stack',
  ],
  openGraph: {
    type: 'website',
    url: 'https://murtaza-portfolio.vercel.app',
    title: config.site.title,
    description: config.site.description,
    siteName: config.site.author,
  },
  twitter: {
    card: 'summary_large_image',
    title: config.site.title,
    description: config.site.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
