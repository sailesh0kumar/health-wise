import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HealthWise — Your AI Health Companion',
  description: 'Turn scattered prescriptions into actionable health intelligence. AI-powered health tracking, pattern analysis, and personalized diet plans.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

