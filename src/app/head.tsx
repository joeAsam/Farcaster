import Head from 'next/head';

import { ReactElement } from 'react';

import { NextPage } from 'next';

export default function HeadMeta() {
  return (
    <>
      <Head>
        <meta property="fc:frame" content="vNext" /> 
        <meta property="og:title" content="My Farcaster Mini App" />
        <meta property="og:description" content="Testing ngrok embed" />
        <meta property="og:image" content="https://your-site.com/preview.png" />
      </Head>
    </>
  );
}

export const metadata = {
  title: 'Base Shoutouts',
  other: {
    'fc:miniapp': JSON.stringify({
      version: '1',
      imageUrl: `${process.env.NEXT_PUBLIC_URL}/og-image.png`,
      button: {
        title: 'Launch Shoutouts',
        action: {
          type: 'launch_frame',
          name: 'Base Shoutouts',
          url: process.env.NEXT_PUBLIC_URL,
          splashImageUrl: `${process.env.NEXT_PUBLIC_URL}/splash.png`,
          splashBackgroundColor: '#ffffff',
        },
      },
    }),
  },
};