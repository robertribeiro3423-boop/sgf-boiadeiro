import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'SGF Boiadeiro',
  description: 'Sistema de gestão e matemática do boi',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}