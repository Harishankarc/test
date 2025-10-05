import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https://picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  env: {
    // IMPORTANT: This is a placeholder key.
    // Replace "YOUR_API_KEY_HERE" with your actual Google Maps API key for the map to work correctly.
    GOOGLE_MAPS_API_KEY: "YOUR_API_KEY_HERE",
  }
};

export default nextConfig;
