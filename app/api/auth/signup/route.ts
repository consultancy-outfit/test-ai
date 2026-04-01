import { cookies } from 'next/headers'
import {
  createUser,
  findUserByEmail,
  createToken,
  toPublicUser,
  COOKIE_NAME,
  COOKIE_OPTIONS,
} from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json() as {
      name?: string
      email?: string
      password?: string
    }

    if (!name?.trim() || !email?.trim() || !password) {
      return Response.json({ error: 'Name, email and password are required' }, { status: 400 })
    }
    if (password.length < 8) {
      return Response.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return Response.json({ error: 'Invalid email address' }, { status: 400 })
    }
    if (findUserByEmail(email)) {
      return Response.json({ error: 'An account with this email already exists' }, { status: 409 })
    }

    const user = await createUser(name, email, password)
    const token = createToken(user.id)

    const cookieStore = await cookies()
    cookieStore.set(COOKIE_NAME, token, COOKIE_OPTIONS)

    return Response.json({ user: toPublicUser(user) }, { status: 201 })
  } catch (err) {
    console.error('Signup error:', err)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
