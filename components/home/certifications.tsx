'use client'

import Image from 'next/image'
import { Award, BadgeCheck, ShieldCheck, Star } from 'lucide-react'

const certifications = [
  {
    name: 'ISO 9001',
    description: 'Kalite Yönetim Sistemi',
    icon: Award
  },
  {
    name: 'Güvenli Alışveriş',
    description: 'SSL Sertifikalı',
    icon: ShieldCheck
  },
  {
    name: 'Müşteri Memnuniyeti',
    description: '4.8/5 Yıldız',
    icon: Star
  },
  {
    name: 'Oeko-Tex',
    description: 'Tekstil Güven Belgesi',
    icon: BadgeCheck
  }
]

const partners = [
  {
    name: 'Partner 1',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+1'
  },
  {
    name: 'Partner 2',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+2'
  },
  {
    name: 'Partner 3',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+3'
  },
  {
    name: 'Partner 4',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+4'
  },
  {
    name: 'Partner 5',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+5'
  },
  {
    name: 'Partner 6',
    logo: 'https://via.placeholder.com/150x80/e5e7eb/6b7280?text=Partner+6'
  }
]

export default function Certifications() {
  return (
    <section className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-10">
            Sertifikalar & Güvenlik
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-linear-to-br from-blue-500 to-purple-600 rounded-full mb-3 group-hover:scale-110 transition">
                  <cert.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">
                  {cert.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners */}
        <div>
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-10">
            İş Ortaklarımız
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 flex items-center justify-center shadow-sm hover:shadow-md transition grayscale hover:grayscale-0"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={150}
                  height={80}
                  className="max-w-full h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium">Güvenli Ödeme</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium">2-3 Gün Teslimat</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium">%100 Müşteri Memnuniyeti</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium">Kalite Garantisi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}