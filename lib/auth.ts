import crypto from 'crypto'

export interface StoredUser {
  id: string
  name: string
  email: string
  passwordHash: string
  salt: string
  createdAt: string
}

export interface PublicUser {
  id: string
  name: string
  email: string
  createdAt: string
}

// ── In-memory user store (resets on server restart — swap for a DB in production) ──
const usersById = new Map<string, StoredUser>()
const usersByEmail = new Map<string, StoredUser>()

const JWT_SECRET = process.env.JWT_SECRET ?? 'testai-dev-secret-change-in-production'
const TOKEN_TTL = 7 * 24 * 60 * 60 // 7 days in seconds

// ── Password hashing ────────────────────────────────────────────────────────────
export function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = crypto.randomBytes(16).toString('hex')
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, key) => {
      if (err) reject(err)
      else resolve({ hash: key.toString('hex'), salt })
    })
  })
}

export function verifyPassword(password: string, hash: string, salt: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, key) => {
      if (err) reject(err)
      else {
        try {
          resolve(crypto.timingSafeEqual(Buffer.from(key.toString('hex'), 'hex'), Buffer.from(hash, 'hex')))
        } catch {
          resolve(false)
        }
      }
    })
  })
}

// ── JWT ─────────────────────────────────────────────────────────────────────────
export function createToken(userId: string): string {
  const payload = { userId, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL }
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(data).digest('base64url')
  return `${data}.${sig}`
}

export function verifyToken(token: string): { userId: string } | null {
  try {
    const [data, sig] = token.split('.')
    if (!data || !sig) return null
    const expected = crypto.createHmac('sha256', JWT_SECRET).update(data).digest('base64url')
    if (sig !== expected) return null
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString()) as { userId: string; exp: number }
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return { userId: payload.userId }
  } catch {
    return null
  }
}

// ── User CRUD ───────────────────────────────────────────────────────────────────
export async function createUser(name: string, email: string, password: string): Promise<StoredUser> {
  const { hash, salt } = await hashPassword(password)
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    passwordHash: hash,
    salt,
    createdAt: new Date().toISOString(),
  }
  usersById.set(user.id, user)
  usersByEmail.set(user.email, user)
  return user
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return usersByEmail.get(email.toLowerCase().trim())
}

export function findUserById(id: string): StoredUser | undefined {
  return usersById.get(id)
}

export function toPublicUser(user: StoredUser): PublicUser {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt }
}

// ── Cookie config ───────────────────────────────────────────────────────────────
export const COOKIE_NAME = 'auth-token'
export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: TOKEN_TTL,
  path: '/',
}
