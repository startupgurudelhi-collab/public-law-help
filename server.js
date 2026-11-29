import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const port = process.env.PORT || 3000;

const app = express();

app.disable('x-powered-by');

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    built: fs.existsSync(distIndex),
  });
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '1d' }));
}

// SPA fallback for client-side routes
app.get('*', (_req, res) => {
  if (fs.existsSync(distIndex)) {
    res.sendFile(distIndex);
    return;
  }
  res.status(503).send('Application build output (dist/index.html) is missing. Run npm run build.');
});

app.listen(port, () => {
  console.log(`PUBLIC LAW HELP server listening on port/socket: ${port}`);
});
