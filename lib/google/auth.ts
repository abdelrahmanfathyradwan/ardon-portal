import { google } from 'googleapis'

export const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/webmasters.readonly',
  'https://www.googleapis.com/auth/analytics.readonly',
]

export type GoogleCredentials = {
  clientEmail: string
  privateKey: string
}

/** Reads the service-account env vars and normalises escaped newlines in the key. */
export function getGoogleCredentials(): GoogleCredentials | null {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const rawKey = process.env.GOOGLE_PRIVATE_KEY
  if (!clientEmail || !rawKey) return null
  const privateKey = rawKey.includes('\\n') ? rawKey.replace(/\\n/g, '\n') : rawKey
  return { clientEmail, privateKey }
}

export type GoogleAuthClient = InstanceType<typeof google.auth.JWT>

export function getGoogleAuth(): GoogleAuthClient | null {
  const credentials = getGoogleCredentials()
  if (!credentials) return null
  return new google.auth.JWT({
    email: credentials.clientEmail,
    key: credentials.privateKey,
    scopes: GOOGLE_SCOPES,
  })
}
