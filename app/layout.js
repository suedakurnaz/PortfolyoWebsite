import './globals.css';

export const metadata = {
  title: 'Sueda Kurnaz Portfolio',
  description: 'Mühendislik Temelli Tasarım',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Bungee&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
