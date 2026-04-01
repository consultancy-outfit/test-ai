import { NextResponse } from 'next/server'
import { allModels, getFeaturedModels, getTrendingModels, getModelsByLab, getModelsByCategory, searchModels } from '@/lib/models-db'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')
  const lab = searchParams.get('lab')
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')
  const trending = searchParams.get('trending')

  let results = allModels

  if (q) {
    results = searchModels(q)
  } else if (lab) {
    results = getModelsByLab(lab)
  } else if (category) {
    results = getModelsByCategory(category)
  } else if (featured === 'true') {
    results = getFeaturedModels()
  } else if (trending === 'true') {
    results = getTrendingModels()
  }

  return NextResponse.json({ models: results, total: results.length })
}
