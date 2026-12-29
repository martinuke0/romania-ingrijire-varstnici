export const metadata = {
  title: 'Îngrijire Vârstnici',
  description: 'Home care coordination for elderly in Romania',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}