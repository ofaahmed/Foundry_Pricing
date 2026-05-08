import type { Metadata } from 'next'
import { Inter, Source_Serif_4 } from 'next/font/google'
import Script from 'next/script'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
  weight: ['400', '600'],
})

// TODO: Replace REPLACE_WITH_DOMAIN with your real domain (e.g. foundrypricing.com)
export const metadata: Metadata = {
  metadataBase: new URL('https://REPLACE_WITH_DOMAIN.com'),
  title: {
    default:
      'Foundry Pricing & FP&A — Fortune 500 Pricing Capability for $5–50M Distributors',
    template: '%s | Foundry Pricing & FP&A',
  },
  description:
    'Fortune 500 distributors have run dedicated pricing teams for 30 years to recover 2–5 points of margin. AI now makes the same capability affordable for $10M operators. Free 60-day diagnostic surfaces $80K–$500K of recoverable margin before you pay us.',
  openGraph: {
    type: 'website',
    siteName: 'Foundry Pricing & FP&A',
    title:
      'Foundry Pricing & FP&A — Fortune 500 Pricing Capability for $5–50M Distributors',
    description:
      'Fortune 500 distributors have run dedicated pricing teams for 30 years to recover 2–5 points of margin. AI now makes the same capability affordable for $10M operators.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Foundry Pricing & FP&A — Margin recovery for distributors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Foundry Pricing & FP&A — Fortune 500 Pricing Capability for $5–50M Distributors',
    description:
      'Free 60-day diagnostic surfaces $80K–$500K of recoverable margin before you pay us.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <head>
        {/*
         * TODO: RB2B pixel — paste your key and uncomment this block
         * Replace REPLACE_WITH_RB2B_KEY with your actual RB2B key
         */}
        {/*
        <Script id="rb2b-pixel" strategy="afterInteractive">{`
          !function(){var reb2b=window.reb2b=window.reb2b||[];
          if(reb2b.invoked)return;reb2b.invoked=true;reb2b.methods=["identify","collect"];
          reb2b.factory=function(method){return function(){var args=Array.prototype.slice.call(arguments);
          args.unshift(method);reb2b.push(args);return reb2b;};};
          for(var i=0;i<reb2b.methods.length;i++){var key=reb2b.methods[i];reb2b[key]=reb2b.factory(key);}
          reb2b.load=function(key){var script=document.createElement("script");
          script.type="text/javascript";script.async=true;
          script.src="https://s3-us-west-2.amazonaws.com/b2bjsstore/b/"+key+"/reb2b.js.gz";
          var first=document.getElementsByTagName("script")[0];
          first.parentNode.insertBefore(script,first);};
          reb2b.SNIPPET_VERSION="1.0.1";
          reb2b.load("REPLACE_WITH_RB2B_KEY");}();
        `}</Script>
        */}

        {/*
         * TODO: Leadfeeder pixel — paste your tracker ID and uncomment this block
         * Replace REPLACE_WITH_LEADFEEDER_ID with your actual Leadfeeder tracker ID
         */}
        {/*
        <Script id="leadfeeder-pixel" strategy="afterInteractive">{`
          (function(ss,ex){
            window.ldfdr=window.ldfdr||function(){(ldfdr._q=ldfdr._q||[]).push([].slice.call(arguments));};
            (function(d,s){
              fs=d.getElementsByTagName(s)[0];
              function ce(src){var cs=d.createElement(s);cs.src=src;cs.async=1;fs.parentNode.insertBefore(cs,fs);}
              ce('https://sc.lfeeder.com/ld/REPLACE_WITH_LEADFEEDER_ID.js');
            })(document,'script');
          })(window);
        `}</Script>
        */}
      </head>
      <body>
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
