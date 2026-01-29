'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const productImages = {
  default: '/images/peptide-default.svg',
  tirzepatide: '/images/tirzepatide.svg',
  semaglutide: '/images/semaglutide.svg',
  bpc157: '/images/bpc157.svg',
  'tb-500': '/images/tb500.svg',
  'ghk-cu': '/images/ghkcu.svg',
  nad: '/images/nad.svg',
  cjc: '/images/cjc.svg',
  sermorelin: '/images/sermorelin.svg',
  melanotan: '/images/melanotan.svg',
}

export default function ProductCard({ product, index }) {
  const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const imageKey = slug.replace(/-/g, '').substring(0, 8) || 'default'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/products/${slug}`}>
        <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
          <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-8 flex items-center justify-center">
            <div className="w-32 h-32 bg-white rounded-full shadow-inner flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <div className="text-4xl font-bold text-primary-500">
                {product.name.split(' ')[0].substring(0, 3).toUpperCase()}
              </div>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-dark-100 mb-2 group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2 mb-4">
              {product.shortDescription}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{product.strength}</span>
              <span className="text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
                Learn More →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
