import { Shirt, Zap, Shield, Heart } from 'lucide-react'

const features = [
  {
    icon: Shirt,
    title: 'Kaliteli Kumaş',
    description: '%100 pamuk, nefes alan, dayanıklı kumaşlar kullanıyoruz.'
  },
  {
    icon: Zap,
    title: 'Hızlı Üretim',
    description: 'Siparişin 2-3 iş günü içinde hazır ve kargoda.'
  },
  {
    icon: Shield,
    title: 'Kalite Garantisi',
    description: 'Baskılarımız yıkamaya dayanıklı ve solmaz.'
  },
  {
    icon: Heart,
    title: 'Müşteri Memnuniyeti',
    description: '7/24 müşteri desteği ve kolay iade sistemi.'
  }
]

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Neden Bizi Seçmelisiniz?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kaliteli ürün, hızlı teslimat ve müşteri memnuniyeti önceliğimiz
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl hover:bg-gray-50 transition"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}