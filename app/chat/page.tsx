import { Suspense } from 'react'
import ChatInterface from '@/components/chat/ChatInterface'

export const metadata = {
  title: 'Chat — TestAi',
  description: 'Chat with AI models on TestAi',
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center bg-[#0A0A12]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#7C3AED] to-[#4F46E5] flex items-center justify-center text-white font-bold text-xl mx-auto mb-3 animate-pulse shadow-lg shadow-violet-500/30">N</div>
          <p className="text-[#9898B8] text-sm">Loading TestAi...</p>
        </div>
      </div>
    }>
      <ChatInterface />
    </Suspense>
  )
}
