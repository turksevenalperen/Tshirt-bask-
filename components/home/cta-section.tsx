import Link from 'next/link'
import { ArrowRight, UserPlus } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 bg-linear-to-br from-blue-600 to-purple-700">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Hemen Tasarlamaya Başla!
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          Özel tasarım tişörtünü oluştur, biz senin için basalım
        </p>

        

        
      </div>
    </section>
  )
}