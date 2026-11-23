import fs from 'fs';
import path from 'path';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const FALLBACK_FIREBASE_PROJECT_ID = 'gen-lang-client-0847268386';

function resolveProjectId(): string {
  const envProjectId = process.env.FIREBASE_PROJECT_ID?.trim();
  if (envProjectId) return envProjectId;

  const candidatePaths = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
  ];

  for (const configPath of candidatePaths) {
    try {
      if (fs.existsSync(configPath)) {
        const raw = fs.readFileSync(configPath, 'utf8');
        const parsed = JSON.parse(raw) as { projectId?: string };
        if (parsed?.projectId) {
          return parsed.projectId;
        }
      }
    } catch {
      // Fall back to default project ID if config file is unavailable in bundled runtime
    }
  }

  return FALLBACK_FIREBASE_PROJECT_ID;
}

if (!getApps().length) {
  const defaultProjectId = resolveProjectId();
  const serviceAccountRaw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (serviceAccountRaw) {
    try {
      const parsed = JSON.parse(serviceAccountRaw);
      initializeApp({
        credential: cert(parsed),
        projectId: parsed.project_id || defaultProjectId,
      });
    } catch {
      initializeApp({
        projectId: defaultProjectId,
      });
    }
  } else {
    initializeApp({
      projectId: defaultProjectId,
    });
  }
}

export const adminAuth = getAuth();
