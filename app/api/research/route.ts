import { NextResponse } from 'next/server'
import { articles, getFeaturedArticles, getTrendingArticles, getArticlesByCategory } from '@/lib/research-db'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')
  const trending = searchParams.get('trending')
  const q = searchParams.get('q')

  let results = articles

  if (featured === 'true') {
    results = getFeaturedArticles()
  } else if (trending === 'true') {
    results = getTrendingArticles()
  } else if (category) {
    results = getArticlesByCategory(category)
  } else if (q) {
    const lq = q.toLowerCase()
    results = articles.filter(a =>
      a.title.toLowerCase().includes(lq) ||
      a.summary.toLowerCase().includes(lq) ||
      a.tags.some(t => t.includes(lq))
    )
  }

  return NextResponse.json({ articles: results, total: results.length })
}
