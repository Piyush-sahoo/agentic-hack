import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sample Hotel - AI Voice Assistant',
  description: 'Voice assistant powered by Vapi and Retell AI for hotel booking and support',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
