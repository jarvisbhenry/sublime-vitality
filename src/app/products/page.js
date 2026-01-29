'use client'

import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'

const products = [
  {
    name: 'Tirzepatide',
    shortDescription: 'Dual GIP/GLP-1 receptor agonist for weight loss and diabetes management.',
    strength: '30mg, 40mg, 60mg',
    benefits: ['Significant weight loss', 'Blood sugar control', 'Metabolic support'],
    category: 'Weight Management',
  },
  {
    name: 'Semaglutide',
    shortDescription: 'GLP-1 receptor agonist approved for weight loss and diabetes management.',
    strength: '5mg, 10mg',
    benefits: ['Weight management', 'Appetite control', 'Blood glucose support'],
    category: 'Weight Management',
  },
  {
    name: 'Retatrutide',
    shortDescription: 'Triple GIP/GLP-1/glucagon agonist for significant weight loss.',
    strength: '20mg, 30mg',
    benefits: ['Triple receptor action', 'Obesity treatment', 'Diabetes support'],
    category: 'Weight Management',
  },
  {
    name: 'NAD+',
    shortDescription: 'Coenzyme supporting cellular energy, repair, and anti-aging.',
    strength: '500mg',
    benefits: ['Cellular energy', 'Anti-aging support', 'DNA repair'],
    category: 'Anti-Aging',
  },
  {
    name: 'BPC-157',
    shortDescription: 'Promotes healing of muscles, tendons, and gut health.',
    strength: '10mg',
    benefits: ['Tissue repair', 'Gut health', 'Athletic recovery'],
    category: 'Recovery',
  },
  {
    name: 'TB-500',
    shortDescription: 'Thymosin Beta-4 enhances tissue repair and reduces inflammation.',
    strength: '10mg',
    benefits: ['Tissue repair', 'Inflammation reduction', 'Recovery support'],
    category: 'Recovery',
  },
  {
    name: 'BPC-157/TB-500',
    shortDescription: 'Wolverine stack blend for tissue repair and recovery.',
    strength: '10mg/10mg',
    benefits: ['Combined healing', 'Recovery optimization', 'Inflammation control'],
    category: 'Recovery',
  },
  {
    name: 'BPC-157/TB-500/GHK-Cu',
    shortDescription: 'Glow protocol blend for skin rejuvenation and anti-aging.',
    strength: '10mg/10mg/50mg',
    benefits: ['Skin rejuvenation', 'Tissue repair', 'Anti-aging'],
    category: 'Anti-Aging',
  },
  {
    name: 'GHK-Cu',
    shortDescription: 'Copper peptide that boosts collagen and reduces wrinkles.',
    strength: '75mg',
    benefits: ['Collagen production', 'Skin health', 'Hair support'],
    category: 'Anti-Aging',
  },
  {
    name: 'CJC-1295',
    shortDescription: 'GHRH analog promoting muscle growth, fat loss, and recovery.',
    strength: '5mg',
    benefits: ['Muscle growth', 'Fat loss', 'Recovery enhancement'],
    category: 'Performance',
  },
  {
    name: 'Sermorelin',
    shortDescription: 'GHRH analog boosting growth hormone for muscle and anti-aging.',
    strength: '10mg',
    benefits: ['GH stimulation', 'Anti-aging', 'Muscle support'],
    category: 'Performance',
  },
  {
    name: 'Tesamorelin',
    shortDescription: 'GHRH analog specifically promoting fat loss.',
    strength: '10mg',
    benefits: ['Targeted fat loss', 'Metabolic support', 'Body composition'],
    category: 'Weight Management',
  },
  {
    name: 'Ipamorelin',
    shortDescription: 'Stimulates growth hormone for muscle growth and fat loss.',
    strength: '5mg',
    benefits: ['GH release', 'Muscle growth', 'Fat metabolism'],
    category: 'Performance',
  },
  {
    name: 'CJC-1295/Ipamorelin',
    shortDescription: 'Peptide blend for growth hormone release and recovery.',
    strength: '5mg/5mg',
    benefits: ['Stacked GH support', 'Muscle growth', 'Recovery'],
    category: 'Performance',
  },
  {
    name: 'PT-141',
    shortDescription: 'Bremelanotide for improving sexual function and libido.',
    strength: '10mg',
    benefits: ['Libido enhancement', 'Sexual function', 'Mood support'],
    category: 'Sexual Health',
  },
  {
    name: 'AOD-9604',
    shortDescription: 'Fat-burning peptide regulating metabolism and lipolysis.',
    strength: '5mg',
    benefits: ['Fat metabolism', 'Weight management', 'Lipolysis'],
    category: 'Weight Management',
  },
  {
    name: 'IGF-1 LR3',
    shortDescription: 'Mimics insulin-like growth factor-1 for muscle growth.',
    strength: '1mg',
    benefits: ['Muscle hypertrophy', 'Anabolic support', 'Recovery'],
    category: 'Performance',
  },
  {
    name: 'MOTS-C',
    shortDescription: 'Mitochondrial peptide regulating metabolism and weight loss.',
    strength: '20mg',
    benefits: ['Mitochondrial health', 'Metabolic regulation', 'Energy support'],
    category: 'Energy',
  },
  {
    name: 'Glutathione',
    shortDescription: 'Tripeptide antioxidant for detoxification and skin brightening.',
    strength: '1500mg',
    benefits: ['Antioxidant support', 'Detoxification', 'Skin brightening'],
    category: 'Anti-Aging',
  },
  {
    name: 'HGH',
    shortDescription: 'Human Growth Hormone for muscle growth, fat loss, and anti-aging.',
    strength: '15iu, 36iu',
    benefits: ['Muscle growth', 'Anti-aging', 'Body composition'],
    category: 'Performance',
  },
  {
    name: 'Melanotan II',
    shortDescription: 'Enhances skin tanning and libido. Known as the Barbie peptide.',
    strength: '10mg',
    benefits: ['Skin tanning', 'Melanin production', 'Libido support'],
    category: 'Skin',
  },
]

const categories = ['All', 'Weight Management', 'Anti-Aging', 'Recovery', 'Performance', 'Energy', 'Sexual Health', 'Skin']

export default function ProductsPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-4">
            Our Products
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Premium RX-quality peptides, lyophilized for maximum stability.
            Every batch includes a Certificate of Analysis (COA).
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                index === 0
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>

        {/* Quality Badge */}
        <div className="mt-16 bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-100 mb-2">Quality Guaranteed</h3>
          <p className="text-gray-600">
            Every batch is tested in FDA-registered laboratories. Certificate of Analysis (COA) included with each order.
          </p>
        </div>
      </div>
    </div>
  )
}
