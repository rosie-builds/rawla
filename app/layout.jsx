import './globals.css';
import { Providers } from '@/components/providers';
import { Header, Footer, Toast } from '@/components/chrome';

export const metadata = {
  title: 'RAML — ملابس تُخاط في القاهرة',
  description:
    'رَمْل: كتان وقطن مصري، مقصوص ومخيط في القاهرة بكميات صغيرة. متجر تجريبي للعرض فقط.',
  applicationName: 'RAML',
  manifest: '/rawla/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'RAML' },
  icons: {
    icon: [{ url: '/rawla/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/rawla/icons/icon-192.png', sizes: '192x192' }],
  },
  openGraph: {
    title: 'RAML — Cairo',
    description: 'Linen and cotton, cut in Cairo in small runs.',
    images: ['/rawla/images/rawla-hero-campaign.png'],
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#14120f',
};

const boot = `(function(){try{var l=localStorage.getItem('rawla.lang.v1');if(l!=='en'&&l!=='ar')l='ar';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <Providers>
          <a href="#main" className="skip">تخطي إلى المحتوى</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Toast />
        </Providers>
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/rawla/sw.js',{scope:'/rawla/'}).catch(function(){});});}`,
          }}
        />
      </body>
    </html>
  );
}
