'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ProductDetail({ product, slug }) {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <Link href="/" className="text-gray-500 hover:text-primary-600">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/products" className="text-gray-500 hover:text-primary-600">Products</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-dark-100 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-12 flex items-center justify-center"
          >
            <div className="w-64 h-64 bg-white rounded-full shadow-lg flex items-center justify-center">
              <span className="text-6xl font-bold text-primary-500">
                {product.name.split(' ')[0].substring(0, 3).toUpperCase()}
              </span>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
              {product.category}
            </div>
            <h1 className="text-4xl font-bold text-dark-100 mb-4">{product.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{product.fullDescription}</p>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-dark-100 mb-3">Available Strengths</h3>
              <p className="text-gray-700">{product.strength}</p>
            </div>

            {/* Quality Badge */}
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-4 mb-8 flex items-start space-x-4">
              <svg className="w-8 h-8 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div>
                <h4 className="font-semibold text-dark-100">Certificate of Analysis</h4>
                <p className="text-gray-600 text-sm">Every batch comes with a COA for purity and potency verification.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-dark-100 mb-6">Health Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.benefits.map((benefit, index) => (
              <div key={index} className="bg-white border border-gray-100 rounded-xl p-4 flex items-start space-x-3">
                <svg className="w-6 h-6 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Usage & Storage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white border border-gray-100 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              Usage Instructions
            </h3>
            <p className="text-gray-600">{product.usage}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white border border-gray-100 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              Storage
            </h3>
            <p className="text-gray-600">{product.storage}</p>
          </motion.div>
        </div>

        {/* Warnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-amber-50 border border-amber-200 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Important Warnings
          </h3>
          <ul className="space-y-2">
            {product.warnings.map((warning, index) => (
              <li key={index} className="text-amber-800 text-sm flex items-start">
                <span className="mr-2">•</span>
                {warning}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-amber-700 text-sm">
            Always consult with a qualified healthcare provider before starting any peptide regimen.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">Ready to order {product.name}?</p>
          <button className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium transition-all hover:scale-105">
            Contact Us to Order
          </button>
        </motion.div>
      </div>
    </div>
  )
}
