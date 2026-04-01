import { NextResponse } from 'next/server'
import { getModelById } from '@/lib/models-db'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const model = getModelById(id)
  if (!model) {
    return NextResponse.json({ error: 'Model not found' }, { status: 404 })
  }
  return NextResponse.json({ model })
}
