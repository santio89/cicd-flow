import app from './app.js';
import { APP_NAME, getPort } from './config.js';

const port = getPort();

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`${APP_NAME} listening at http://localhost:${port}`);
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});