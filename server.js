import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const port = process.env.PORT || 3000;

const hasDistDir = fs.existsSync(distDir);
const hasDistIndex = fs.existsSync(distIndex);

const app = express();

app.disable('x-powered-by');

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    built: hasDistIndex,
  });
});

if (hasDistDir) {
  app.use(express.static(distDir, { maxAge: '1d' }));
} else {
  console.warn('[PUBLIC LAW HELP] dist directory not found at startup:', distDir);
}

// SPA fallback for client-side routes
app.get('*', (_req, res, next) => {
  if (!hasDistIndex) {
    res
      .status(503)
      .send('Application build output (dist/index.html) is missing. Run npm run build.');
    return;
  }

  res.sendFile(distIndex, (err) => {
    if (err) {
      if (!res.headersSent) {
        next(err);
      }
    }
  });
});

// Express error handler to avoid unhandled socket hangs
app.use((err, _req, res, _next) => {
  console.error('[PUBLIC LAW HELP] Request error:', err?.message || err);
  if (!res.headersSent) {
    res.status(500).send('Internal Server Error');
  }
});

let serverInstance = null;
let isShuttingDown = false;

function shutdown(signal, exitCode = 0) {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;
  console.log(`[PUBLIC LAW HELP] Received ${signal} (pid ${process.pid}). Shutting down cleanly...`);

  if (!serverInstance) {
    process.exit(exitCode);
    return;
  }

  // Ensure stalled keep-alive sockets cannot hold the process alive past host restart timeout
  const forceExitTimer = setTimeout(() => {
    console.warn('[PUBLIC LAW HELP] Force closing remaining connections after shutdown grace period.');
    if (typeof serverInstance.closeAllConnections === 'function') {
      serverInstance.closeAllConnections();
    }
    process.exit(exitCode);
  }, 4000);
  forceExitTimer.unref();

  serverInstance.close((closeErr) => {
    clearTimeout(forceExitTimer);
    if (closeErr) {
      console.error('[PUBLIC LAW HELP] Error while closing HTTP server:', closeErr);
      process.exit(1);
      return;
    }
    console.log('[PUBLIC LAW HELP] HTTP server closed cleanly.');
    process.exit(exitCode);
  });

  // Close idle keep-alive sockets after server stops accepting new connections
  if (typeof serverInstance.closeIdleConnections === 'function') {
    serverInstance.closeIdleConnections();
  }
}

function startServer() {
  if (serverInstance) {
    return serverInstance;
  }

  const server = app.listen(port, () => {
    console.log(`[PUBLIC LAW HELP] Server listening on port/socket ${port} (pid ${process.pid})`);
  });

  // Bound keep-alive and request timeouts for reverse-proxy (LiteSpeed) hygiene
  server.keepAliveTimeout = 5000;
  server.headersTimeout = 10000;
  server.requestTimeout = 30000;

  server.on('error', (err) => {
    console.error(`[PUBLIC LAW HELP] Fatal server startup/listen error (${err.code || 'UNKNOWN'}):`, err.message);
    process.exit(1);
  });

  serverInstance = server;
  return server;
}

process.once('SIGTERM', () => shutdown('SIGTERM', 0));
process.once('SIGINT', () => shutdown('SIGINT', 0));
process.once('SIGHUP', () => shutdown('SIGHUP', 0));
process.once('SIGUSR2', () => shutdown('SIGUSR2', 0));

function fatalExit(type, err) {
  console.error(`[PUBLIC LAW HELP] Fatal ${type} (pid ${process.pid}):`, err);
  try {
    if (serverInstance) {
      serverInstance.close();
      if (typeof serverInstance.closeAllConnections === 'function') {
        serverInstance.closeAllConnections();
      }
    }
  } catch {
    // Ignore secondary errors during emergency termination
  }
  process.exit(1);
}

process.once('uncaughtException', (err) => fatalExit('uncaughtException', err));
process.once('unhandledRejection', (reason) => fatalExit('unhandledRejection', reason));

startServer();
