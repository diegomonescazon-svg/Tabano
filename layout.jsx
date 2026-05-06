// app/layout.jsx

import './globals.css';

export const metadata = {
  title: 'TÁBANO · Cultura y Vida Cristiana',
  description: 'Educación clásica, artes liberales y formación de formadores para Hispanoamérica.',
  keywords: 'educación clásica, artes liberales, formación, católica, filosofía',
  authors: [{ name: 'Tábano' }],
  creator: 'Tábano',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    url: 'https://tabanocultura.org',
    title: 'TÁBANO · Cultura y Vida Cristiana',
    description: 'Educación clásica, artes liberales y formación de formadores para Hispanoamérica.',
    siteName: 'TÁBANO',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1A1A1A" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
