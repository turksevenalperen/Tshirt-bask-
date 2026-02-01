'use client'

interface SizeSelectorProps {
  selected: string
  onSelect: (size: string) => void
}

const sizes = [
  { value: 'S', label: 'S', description: 'Small' },
  { value: 'M', label: 'M', description: 'Medium' },
  { value: 'L', label: 'L', description: 'Large' },
  { value: 'XL', label: 'XL', description: 'Extra Large' },
  { value: 'XXL', label: 'XXL', description: '2X Large' },
]

export default function SizeSelector({ selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Beden Seçin *
      </label>
      <div className="grid grid-cols-5 gap-3">
        {sizes.map((size) => (
          <button
            key={size.value}
            type="button"
            onClick={() => onSelect(size.value)}
            className={`
              relative p-4 rounded-lg border-2 transition-all
              ${selected === size.value
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400 text-gray-700'
              }
            `}
          >
            <div className="font-bold text-lg">{size.label}</div>
            <div className="text-xs mt-1 opacity-75">{size.description}</div>
            {selected === size.value && (
              <div className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}