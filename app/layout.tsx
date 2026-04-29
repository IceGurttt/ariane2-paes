import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ariane Pães e Doces',
  description: 'Pães, doces e momentos que ficam na memória. Delivery e encomendas em Guaianases, São Paulo.',
  keywords: 'padaria, pães, doces, delivery, Guaianases, São Paulo',
  openGraph: {
    title: 'Ariane Pães e Doces',
    description: 'Pães, doces e momentos que ficam na memória.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
