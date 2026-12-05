import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactWidget from '@/components/ContactWidget';
import { site } from '@/lib/site';
import { images } from '@/lib/images';

const fontsHref =
  'https://fonts.googleapis.com/css2?family=Bevan&family=Carter+One&family=Glegoo:wght@400;700&family=Montserrat:wght@300;400;500;600;700&family=Ramaraja&family=Rowdies:wght@300;400;700&display=swap';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Rai Cement',
    template: '%s - Rai Cement',
  },
  description:
    'Rai Cement manufactures quality cement for construction in the North Rift, South Rift, Nyanza and Western regions of Kenya.',
  icons: {
    icon: images.icon,
    apple: images.icon,
  },
  openGraph: {
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    images: [{ url: images.ogHome }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontsHref} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ContactWidget />
      </body>
    </html>
  );
}
