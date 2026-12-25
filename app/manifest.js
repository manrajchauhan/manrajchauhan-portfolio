export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Manraj Chauhan — Full Stack Developer',
    short_name: 'Manraj',
    start_url: '/',
    display: 'browser',
    background_color: '#ffd43b',
    theme_color: '#ffd43b',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
