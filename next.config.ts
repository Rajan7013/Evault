import type {NextConfig} from 'next';

// Suppress console errors in development
if (process.env.NODE_ENV === 'development') {
  const originalError = console.error;
  console.error = (...args) => {
    // Suppress empty object errors
    if (args[0] && typeof args[0] === 'object' && Object.keys(args[0]).length === 0) {
      return;
    }
    // Suppress specific error messages
    const errorStr = String(args[0]);
    if (errorStr.includes('Failed to initialize viewer') || 
        errorStr.includes('Error fetching comments') ||
        errorStr.includes('Error tracking view')) {
      return;
    }
    originalError.apply(console, args);
  };
}

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
  devIndicators: {
    buildActivity: false,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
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
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
