import { cookies } from 'next/headers'
import {
  findUserByEmail,
  verifyPassword,
  createToken,
  toPublicUser,
  COOKIE_NAME,
  COOKIE_OPTIONS,
} from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json() as {
      email?: string
      password?: string
    }

    if (!email?.trim() || !password) {
      return Response.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const user = findUserByEmail(email)
    if (!user) {
      return Response.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    const valid = await verifyPassword(password, user.passwordHash, user.salt)
    if (!valid) {
      return Response.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    const token = createToken(user.id)
    const cookieStore = await cookies()
    cookieStore.set(COOKIE_NAME, token, COOKIE_OPTIONS)

    return Response.json({ user: toPublicUser(user) })
  } catch (err) {
    console.error('Signin error:', err)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
