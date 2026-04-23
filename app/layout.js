import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const metadata = {
  title: 'Safia Tahir - Robotic AI Engineering Student',
  description: 'Portfolio of Safia Tahir - Passionate Robotic AI Engineering Student from Karachi, specializing in AI, Machine Learning, and Robotics. Explore my projects and skills in artificial intelligence and automation.',
  keywords: ['Safia Tahir', 'Robotic AI Engineering', 'AI Student', 'Machine Learning', 'Robotics', 'Karachi', 'Portfolio', 'Arduino', 'IoT', 'Computer Vision'],
  authors: [{ name: 'Safia Tahir' }],
  creator: 'Safia Tahir',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://safiatahir.vercel.app',
    title: 'Safia Tahir - Robotic AI Engineering Student',
    description: 'Passionate about Robotics & Artificial Intelligence. Currently pursuing Robotic AI Engineering.',
    siteName: 'Safia Tahir Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Safia Tahir Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Safia Tahir - Robotic AI Engineering Student',
    description: 'Passionate about Robotics & Artificial Intelligence',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="bg-cyber-darker text-white antialiased">
        {children}
      </body>
    </html>
  );
}
