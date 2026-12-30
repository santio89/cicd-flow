export const APP_NAME = 'CI/CD Flow';
export const APP_SLUG = 'cicd-flow';

export function getAppVersion(): string {
  return process.env.APP_VERSION ?? 'development';
}

export function getPort(): number {
  const parsed = Number.parseInt(process.env.PORT ?? '3000', 10);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid PORT: ${process.env.PORT}`);
  }

  return parsed;
}