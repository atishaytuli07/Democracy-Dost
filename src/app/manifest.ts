import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Democracy Dost — Indian Election Assistant',
    short_name: 'Democracy Dost',
    description:
      'Interactive guide for Indian school students and first-time voters. Learn the election process, take the voter readiness quiz, and walk through polling day.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F9FA',
    theme_color: '#000080',
    orientation: 'portrait',
    lang: 'en',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
