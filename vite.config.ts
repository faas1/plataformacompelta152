import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import tsconfigPaths from 'vite-tsconfig-paths';

// Custom plugin to resolve @/ imports based on the importing file's location
function contextualAliasPlugin(): Plugin {
  return {
    name: 'contextual-alias',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!importer || !source.startsWith('@/')) return null;
      
      const importerPath = importer.replace(/\\/g, '/');
      
      // Remove @/ prefix to get the relative import path
      const relativePath = source.substring(2); // Remove '@/'
      
      // If importing from client_form, resolve @/ to client_form/src
      if (importerPath.includes('/formulario/client_form/')) {
        return path.resolve(
          __dirname,
          'src/components/formulario/client_form/src',
          relativePath
        );
      }
      
      // If importing from client_whatsapp, resolve @/ to client_whatsapp/src  
      if (importerPath.includes('/formulario/client_whatsapp/')) {
        return path.resolve(
          __dirname,
          'src/components/formulario/client_whatsapp/src',
          relativePath
        );
      }
      
      // Otherwise, let other resolvers handle it (main app's @/ alias)
      return null;
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  define: {
    'import.meta.env.REACT_APP_SUPABASE_URL': JSON.stringify(process.env.REACT_APP_SUPABASE_URL || ''),
    'import.meta.env.REACT_APP_SUPABASE_ANON_KEY': JSON.stringify(process.env.REACT_APP_SUPABASE_ANON_KEY || ''),
  },
  server: {
    host: "0.0.0.0",
    port: parseInt(process.env.PORT || '5000', 10),
    strictPort: false,
    allowedHosts: true,
    hmr: process.env.REPLIT_DEV_DOMAIN ? {
      protocol: 'wss',
      host: process.env.REPLIT_DEV_DOMAIN,
      clientPort: 443,
    } : true,
  },
  build: {
    // Otimizações de build para performance
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: mode === 'development',
    rollupOptions: {
      output: {
        // Code splitting para melhor cache
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu', '@radix-ui/react-select'],
          // Removido platform chunks - React.lazy() já faz o code splitting automaticamente
        },
      },
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    force: false,
    include: [
      'react',
      'react-dom',
      'react-router-dom',
    ],
    // Exclude the formulario client apps from dependency optimization
    // to avoid import resolution errors during scanning
    entries: [
      'index.html',
      'public/test-calendar.html',
      // Exclude client app HTML files from scanning
      '!src/components/formulario/client_form/index.html',
      '!src/components/formulario/client_whatsapp/index.html',
    ],
  },
  plugins: [contextualAliasPlugin(), tsconfigPaths(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: [
      // Specific aliases for formulario apps (must come first - more specific wins)
      { find: '@form', replacement: path.resolve(__dirname, './src/components/formulario/client_form/src') },
      { find: '@whatsapp', replacement: path.resolve(__dirname, './src/components/formulario/client_whatsapp/src') },
      { find: '@shared', replacement: path.resolve(__dirname, './src/components/formulario/shared_form') },
      { find: '@assets', replacement: path.resolve(__dirname, './attached_assets') },
      // Fallback @ alias for main app (less specific, comes last)
      { find: '@/', replacement: path.resolve(__dirname, './src/') },
      { find: '@', replacement: path.resolve(__dirname, './src') },
    ],
  },
}));
