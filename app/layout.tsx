export const metadata = {
  title: "Institutional Accumulation Analyzer",
  description: "Top stocks with stealth accumulation based on NSE bhavcopy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
        <div style={{ maxWidth: 1100, margin: '24px auto', padding: '0 16px' }}>
          <header style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 28, margin: 0 }}>Institutional Accumulation Analyzer</h1>
            <p style={{ color: '#555', marginTop: 8 }}>Analyzes last 5 trading days (NSE bhavcopy) to surface possible stealth accumulation by large players.</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
