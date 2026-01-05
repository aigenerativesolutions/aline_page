import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CValorize+ | Aline Heylmann - Mentoria e Desenvolvimento Humano',
  description: 'Mentoria, Palestras e Programas de Desenvolvimento Humano e Organizacional. Transforme relacionamentos, fortaleça pessoas e construa organizações conscientes.',
  keywords: 'mentoria, desenvolvimento humano, inteligência relacional, palestras, coaching, Aline Heylmann',
  authors: [{ name: 'Aline Heylmann' }],
  openGraph: {
    title: 'CValorize+ | Aline Heylmann',
    description: 'Transformando relacionamentos através da ciência, espiritualidade e inteligência relacional',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
