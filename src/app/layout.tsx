import './globals.css';

export const metadata = {
  title: 'My next aplication',
  description: 'Welcome to my personal next aplication website.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}