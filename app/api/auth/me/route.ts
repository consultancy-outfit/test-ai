import { cookies } from 'next/headers'
import { verifyToken, findUserById, toPublicUser, COOKIE_NAME } from '@/lib/auth'

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(COOKIE_NAME)?.value
    if (!token) return Response.json({ user: null })

    const payload = verifyToken(token)
    if (!payload) return Response.json({ user: null })

    const user = findUserById(payload.userId)
    if (!user) return Response.json({ user: null })

    return Response.json({ user: toPublicUser(user) })
  } catch {
    return Response.json({ user: null })
  }
}
