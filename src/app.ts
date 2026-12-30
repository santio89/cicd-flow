import express from 'express';
import { APP_NAME, APP_SLUG, getAppVersion } from './config.js';

const app = express();

app.disable('x-powered-by');

app.get('/', (_request, response) => {
  const version = getAppVersion();

  response.type('html').send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${APP_NAME}</title>
  </head>
  <body>
    <main>
      <h1>${APP_NAME}</h1>
      <p>The application is running.</p>
      <p>Version: <strong>${version}</strong></p>
      <p><a href="/api/health">Health (JSON)</a></p>
    </main>
  </body>
</html>`);
});

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    service: APP_SLUG,
    version: getAppVersion(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.use((_request, response) => {
  response.status(404).json({
    error: 'Not Found',
    path: _request.path,
  });
});

export default app;