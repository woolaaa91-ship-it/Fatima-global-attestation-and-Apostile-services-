import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const disableHmr = (env.DISABLE_HMR ?? process.env.DISABLE_HMR) === 'true';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
        'next/link': path.resolve(__dirname, 'src/navigation/Link.tsx'),
        'next/navigation': path.resolve(__dirname, 'src/navigation/useRouter.ts'),
        'next/dynamic': path.resolve(__dirname, 'src/navigation/dynamic.tsx'),
        'next/image': path.resolve(__dirname, 'src/navigation/Image.tsx'),
      },
    },
    optimizeDeps: {
      // All client npm packages are explicitly listed below. Disabling runtime dep
      // discovery prevents Vite from re-hashing React mid-session (which causes dual
      // React copies & Invalid Hook Call on lazy routes when HMR is disabled).
      noDiscovery: true,
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'qrcode',
      ],
    },
    build: {
      chunkSizeWarningLimit: 800,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/qrcode')) {
              return 'vendor-qrcode';
            }
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('/src/services/firestoreDataService') || id.includes('/src/lib/firebase')) {
              return 'service-firestore';
            }
            if (id.includes('/src/data/languageTranslations')) {
              return 'data-translations';
            }
            if (id.includes('/src/data/services')) {
              return 'data-services';
            }
            if (id.includes('/src/data/legalPolicies')) {
              return 'data-legal';
            }
            if (id.includes('/src/components/RouteFinder')) {
              return 'feature-route-finder';
            }
            if (id.includes('/src/data/visaCountryProfiles') || id.includes('/src/data/visaChecklists')) {
              return 'data-visa-checklists';
            }
            if (
              id.includes('/src/data/countryDirectory') ||
              id.includes('/src/data/countryMasterProfiles') ||
              id.includes('/src/data/countryEnrichment')
            ) {
              return 'data-countries';
            }
            if (
              id.includes('/src/data/documentCatalog') ||
              id.includes('/src/data/docsEducational') ||
              id.includes('/src/data/docsPersonal') ||
              id.includes('/src/data/docsCommercial') ||
              id.includes('/src/data/docsMedicalSpecialized')
            ) {
              return 'data-documents';
            }
            if (id.includes('/src/data/blog') || id.includes('/src/data/problemGuides')) {
              return 'data-blog-guides';
            }
            if (id.includes('/src/data/knowledgeBase')) {
              return 'data-knowledge';
            }
            if (id.includes('/src/data/dedicatedPages') || id.includes('/src/data/faqs')) {
              return 'data-services-seo';
            }
            if (id.includes('/src/utils/seo')) {
              return 'utils-seo';
            }
          },
        },
      },
    },
    server: {
      port: Number(env.PORT || process.env.PORT) || 3000,
      host: '0.0.0.0',
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: !disableHmr,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: disableHmr ? null : {},
    },
  };
});
