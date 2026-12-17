import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Casos de éxito está dada de baja hasta publicar los propios: redirección temporal.
  async redirects() {
    return [
      { source: '/casos/:path*', destination: '/es', permanent: false },
      { source: '/:locale(es|en)/casos/:path*', destination: '/:locale', permanent: false },
    ];
  },
  // Lint se corre por separado (npm run lint); no bloquea el build de entrega.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default withNextIntl(nextConfig);
