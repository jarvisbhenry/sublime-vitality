'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'

const products = [
  {
    name: 'Tirzepatide',
    shortDescription: 'Dual GIP/GLP-1 receptor agonist for weight loss and diabetes management.',
    strength: '30mg, 40mg, 60mg',
    benefits: ['Significant weight loss', 'Blood sugar control', 'Metabolic support'],
  },
  {
    name: 'Semaglutide',
    shortDescription: 'GLP-1 receptor agonist approved for weight loss and diabetes management.',
    strength: '5mg, 10mg',
    benefits: ['Weight management', 'Appetite control', 'Blood glucose support'],
  },
  {
    name: 'Retatrutide',
    shortDescription: 'Triple GIP/GLP-1/glucagon agonist for significant weight loss.',
    strength: '20mg, 30mg',
    benefits: ['Triple receptor action', 'Obesity treatment', 'Diabetes support'],
  },
  {
    name: 'NAD+',
    shortDescription: 'Coenzyme supporting cellular energy, repair, and anti-aging.',
    strength: '500mg',
    benefits: ['Cellular energy', 'Anti-aging support', 'DNA repair'],
  },
  {
    name: 'BPC-157',
    shortDescription: 'Promotes healing of muscles, tendons, and gut health.',
    strength: '10mg',
    benefits: ['Tissue repair', 'Gut health', 'Athletic recovery'],
  },
  {
    name: 'TB-500',
    shortDescription: 'Thymosin Beta-4 enhances tissue repair and reduces inflammation.',
    strength: '10mg',
    benefits: ['Tissue repair', 'Inflammation reduction', 'Recovery support'],
  },
  {
    name: 'BPC-157/TB-500',
    shortDescription: 'Wolverine stack blend for tissue repair and recovery.',
    strength: '10mg/10mg',
    benefits: ['Combined healing', 'Recovery optimization', 'Inflammation control'],
  },
  {
    name: 'BPC-157/TB-500/GHK-Cu',
    shortDescription: 'Glow protocol blend for skin rejuvenation and anti-aging.',
    strength: '10mg/10mg/50mg',
    benefits: ['Skin rejuvenation', 'Tissue repair', 'Anti-aging'],
  },
  {
    name: 'GHK-Cu',
    shortDescription: 'Copper peptide that boosts collagen and reduces wrinkles.',
    strength: '75mg',
    benefits: ['Collagen production', 'Skin health', 'Hair support'],
  },
  {
    name: 'CJC-1295',
    shortDescription: 'GHRH analog promoting muscle growth, fat loss, and recovery.',
    strength: '5mg',
    benefits: ['Muscle growth', 'Fat loss', 'Recovery enhancement'],
  },
  {
    name: 'Sermorelin',
    shortDescription: 'GHRH analog boosting growth hormone for muscle and anti-aging.',
    strength: '10mg',
    benefits: ['GH stimulation', 'Anti-aging', 'Muscle support'],
  },
  {
    name: 'Tesamorelin',
    shortDescription: 'GHRH analog specifically promoting fat loss.',
    strength: '10mg',
    benefits: ['Targeted fat loss', 'Metabolic support', 'Body composition'],
  },
  {
    name: 'Ipamorelin',
    shortDescription: 'Stimulates growth hormone for muscle growth and fat loss.',
    strength: '5mg',
    benefits: ['GH release', 'Muscle growth', 'Fat metabolism'],
  },
  {
    name: 'CJC-1295/Ipamorelin',
    shortDescription: 'Peptide blend for growth hormone release and recovery.',
    strength: '5mg/5mg',
    benefits: ['Stacked GH support', 'Muscle growth', 'Recovery'],
  },
  {
    name: 'PT-141',
    shortDescription: 'Bremelanotide for improving sexual function and libido.',
    strength: '10mg',
    benefits: ['Libido enhancement', 'Sexual function', 'Mood support'],
  },
  {
    name: 'AOD-9604',
    shortDescription: 'Fat-burning peptide regulating metabolism and lipolysis.',
    strength: '5mg',
    benefits: ['Fat metabolism', 'Weight management', 'Lipolysis'],
  },
  {
    name: 'IGF-1 LR3',
    shortDescription: 'Mimics insulin-like growth factor-1 for muscle growth.',
    strength: '1mg',
    benefits: ['Muscle hypertrophy', 'Anabolic support', 'Recovery'],
  },
  {
    name: 'MOTS-C',
    shortDescription: 'Mitochondrial peptide regulating metabolism and weight loss.',
    strength: '20mg',
    benefits: ['Mitochondrial health', 'Metabolic regulation', 'Energy support'],
  },
  {
    name: 'Glutathione',
    shortDescription: 'Tripeptide antioxidant for detoxification and skin brightening.',
    strength: '1500mg',
    benefits: ['Antioxidant support', 'Detoxification', 'Skin brightening'],
  },
  {
    name: 'HGH',
    shortDescription: 'Human Growth Hormone for muscle growth, fat loss, and anti-aging.',
    strength: '15iu, 36iu',
    benefits: ['Muscle growth', 'Anti-aging', 'Body composition'],
  },
  {
    name: 'Melanotan II',
    shortDescription: 'Enhances skin tanning and libido. Known as the Barbie peptide.',
    strength: '10mg',
    benefits: ['Skin tanning', 'Melanin production', 'Libido support'],
  },
]

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-dark-100 via-dark-200 to-dark-300 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-primary-500/20 rounded-full text-primary-300 text-sm mb-8">
              <span className="w-2 h-2 bg-primary-400 rounded-full mr-2 animate-pulse" />
              FDA Section 503A Compliant
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Premium <span className="text-primary-400">Peptides</span>
              <br />
              Precision Prepared
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
              US-based RX-quality peptides manufactured in FDA-registered facilities.
              Every batch includes a Certificate of Analysis (COA) for your peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium transition-all hover:scale-105"
              >
                View Products
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-all backdrop-blur-sm"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Lab Tested</h3>
              <p className="text-gray-600">Every batch undergoes rigorous testing with COA provided.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Lyophilized</h3>
              <p className="text-gray-600">Vacuum-sealed powder form for up to 2 years stability.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Easy Reconstitution</h3>
              <p className="text-gray-600">Includes BAC water with every vial. Ready to use.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-100 mb-4">Our Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our complete range of premium peptides, each crafted for maximum potency and purity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-4 bg-dark-100 hover:bg-dark-200 text-white rounded-full font-medium transition-all hover:scale-105"
            >
              View All Products
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Health?</h2>
          <p className="text-primary-100 text-lg mb-10">
            Browse our complete catalog of premium peptides. Free COA with every order.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-700 rounded-full font-medium hover:bg-gray-100 transition-all hover:scale-105"
          >
            Browse Products
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
