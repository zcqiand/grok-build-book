export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased" data-fn="M04.F04.I08">
        <Providers>
          <RequireAuth>{children}</RequireAuth>
        </Providers>
      </body>
    </html>
  );
}