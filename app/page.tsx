import * as Constants from '@common/constants';
import * as Utilities from '@common/utilities';

import Bluesky from '@elements/icons/social/Bluesky';
import DefaultLayout from '@elements/shells/DefaultLayout';
import ListItem from '@elements/shells/ListItem';
import Package from '@root/package.json';
import Script from 'next/script';

import type { Metadata } from 'next';

const title = Package.name;
const description = Package.description;
const url = 'https://wireframes.internet.dev';
const handle = '@internetxstudio';
const image = 'https://intdev-global.s3.us-west-2.amazonaws.com/template-twitter-summary-large.png';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    images: [
      {
        url: image,
        width: 1200,
        height: 628,
      },
    ],
  },
  twitter: {
    title,
    description,
    site: handle,
    creator: handle,
    card: 'summary_large_image',
    images: [image],
  },
  icons: {
    icon: '/favicon-32x32.png',
    shortcut: '/favicon-16x16.png',
    apple: [{ url: '/apple-touch-icon.png' }, { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      {
        rel: 'apple-touch-icon-precomposed',
        url: '/apple-touch-icon-precomposed.png',
      },
    ],
  },
};

export default function Page() {
  return (
    <DefaultLayout previewPixelSRC="https://intdev-global.s3.us-west-2.amazonaws.com/template-app-icon.png">
      {/* <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" /> */}
      {/* <Script id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
 
          gtag('config', 'GA_MEASUREMENT_ID');
        `}
      </Script> */}
      <div style={{ lineHeight: '1.6', maxWidth: 768 }}>
        Explore — We have many many examples, components, and{' '}
        <a href="https://github.com/internet-development/nextjs-css-agent-components" target="_blank">
          source code
        </a>{' '}
        for everything listed. Made by the <a href="https://internet.dev">Internet Development Studio Company</a>.
      </div>
      <ul>
        {Constants.TEMPLATE_EXAMPLES.map((each: Record<string, any>, index) => {
          return (
            <ListItem key={each.href} href={each.href} index={Utilities.leftPad(`${index}`, 4)} isWIP={each.isWIP}>
              {each.isBluesky ? <Bluesky height="20px" style={{ marginRight: 16 }} /> : null}
              {each.name}
            </ListItem>
          );
        })}
      </ul>
      <div style={{ marginTop: 88, lineHeight: '1.6', maxWidth: 768 }}>
        Learn — Are you new and want to work alongside the <a href="https://internet.dev">Internet Development Studio</a> team?
      </div>
      <ul style={{ paddingBottom: 128 }}>
        <ListItem index={Utilities.leftPad(`1`, 4)} href="https://github.com/internet-development/nextjs-css-agent-components/issues/2">
          Setting up SSH keys locally (MacOS)
        </ListItem>
        <ListItem index={Utilities.leftPad(`2`, 4)} href="https://github.com/internet-development/nextjs-css-agent-components/issues/3">
          The software we recommend for web development (MacOS)
        </ListItem>
        <ListItem index={Utilities.leftPad(`3`, 4)} href="https://github.com/internet-development/nextjs-css-agent-components/issues/4">
          The anatomy of nextjs-css-agent-components
        </ListItem>
        <ListItem index={Utilities.leftPad(`4`, 4)} href="https://github.com/internet-development/nextjs-css-agent-components/issues/5">
          Accounts, organizations, and data upload
        </ListItem>
      </ul>
    </DefaultLayout>
  );
}
