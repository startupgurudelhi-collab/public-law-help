import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build as viteBuild } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  // Ensure production bundle exists even if the host platform skips the build step
  if (!fs.existsSync(distIndex)) {
    console.log('dist/index.html not found. Running Vite production build...');
    await viteBuild({
      configFile: path.resolve(__dirname, 'vite.config.ts'),
      root: __dirname,
    });
  }

  const app = express();

  app.disable('x-powered-by');

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use(express.static(distDir, { maxAge: '1d' }));

  // SPA fallback for client-side routes
  app.get('*', (_req, res) => {
    res.sendFile(distIndex);
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`PUBLIC LAW HELP server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
