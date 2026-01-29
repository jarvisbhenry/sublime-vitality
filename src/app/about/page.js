'use client'

import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-8 text-center">
            About Sublime Vitality
          </h1>

          <div className="bg-white rounded-3xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold text-dark-100 mb-4">
              Premium Peptides, American Made
            </h2>
            <p className="text-gray-600 mb-6">
              Sublime Vitality is a premier US-based finisher of RX-quality peptides located in Southern California.
              As a direct subsidiary with a licensed physician's office, we are committed to providing high-quality,
              compliant peptide products to support your practice and patients' needs.
            </p>
            <p className="text-gray-600">
              We pride ourselves on delivering exceptional service and products that meet the stringent requirements
              of Section 503A of the FDA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-dark-100 mb-3">Precision Manufacturing</h3>
              <p className="text-gray-600">
                Our peptides are manufactured in FDA-registered facilities using strict quality control standards.
                Every batch is tested for purity and potency.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-dark-100 mb-3">Certificate of Analysis</h3>
              <p className="text-gray-600">
                We provide a COA with every batch, ensuring complete transparency about the quality and
                composition of our products.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-dark-100 mb-3">Lyophilized for Stability</h3>
              <p className="text-gray-600">
                Our peptides come in lyophilized (freeze-dried) powder form, vacuum-sealed for extended shelf life
                up to 2 years.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-dark-100 mb-3">Physician Supported</h3>
              <p className="text-gray-600">
                Backed by a licensed physician's office, our products meet the highest standards of
                medical-grade quality.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 text-white text-center">
            <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
            <p className="text-primary-100 max-w-2xl mx-auto">
              Every product we sell meets our rigorous standards for quality, purity, and efficacy.
              When you choose Sublime Vitality, you're choosing the best for your health.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
