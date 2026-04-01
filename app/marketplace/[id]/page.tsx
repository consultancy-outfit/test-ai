import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ModelDetailClient from '@/components/marketplace/ModelDetailClient'
import { getModelById, allModels } from '@/lib/models-db'

export async function generateStaticParams() {
  return allModels.map(m => ({ id: m.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const model = getModelById(id)
  if (!model) return { title: 'Model Not Found — TestAi' }
  return {
    title: `${model.name} — TestAi`,
    description: model.description,
  }
}

export default async function ModelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const model = getModelById(id)
  if (!model) notFound()

  return (
    <div className="min-h-screen bg-[#0A0A12]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ModelDetailClient model={model} />
      </main>
      <Footer />
    </div>
  )
}
