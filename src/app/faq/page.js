'use client'

import { motion } from 'framer-motion'

const faqs = [
  {
    question: 'What are peptides?',
    answer: 'Peptides are short chains of amino acids that act as building blocks of proteins. They play crucial roles in various biological functions and are used therapeutically for health, performance, and anti-aging purposes.'
  },
  {
    question: 'Are your peptides FDA approved?',
    answer: 'Our peptides are manufactured in FDA-registered facilities and comply with Section 503A of the FDA. We provide Certificates of Analysis (COA) for every batch. Note: Peptides themselves are not individually FDA-approved for all indications.'
  },
  {
    question: 'What is a Certificate of Analysis (COA)?',
    answer: 'A COA is a document that verifies the purity, potency, and quality of our peptides. Every batch we sell comes with a COA, so you know exactly what you\'re getting.'
  },
  {
    question: 'How should I store the peptides?',
    answer: 'Most of our peptides should be refrigerated at 2-8°C (36-46°F). Do not freeze. Keep away from direct sunlight and heat. Lyophilized powder can be stored longer; once reconstituted, use within the recommended timeframe.'
  },
  {
    question: 'Do I need a prescription?',
    answer: 'Many of our peptides are available for research purposes. For therapeutic use, we recommend consulting with a healthcare provider who can guide you on the appropriate peptides and dosing for your needs.'
  },
  {
    question: 'How are the peptides shipped?',
    answer: 'We ship all peptides with cold-chain packaging to ensure stability during transit. Orders are typically processed within 1-2 business days.'
  },
  {
    question: 'What is the difference between lyophilized and liquid peptides?',
    answer: 'Lyophilized (freeze-dried) peptides are more stable and can last up to 2 years when properly stored. Liquid peptides typically have a shorter shelf life (60 days). All our peptides come lyophilized for maximum potency.'
  },
  {
    question: 'Can I return or exchange products?',
    answer: 'Due to the nature of our products, we cannot accept returns. If there is an issue with your order, please contact us within 7 days of receipt.'
  }
]

export default function FAQPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-4 text-center">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Find answers to common questions about our peptides and ordering process.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <h3 className="text-lg font-semibold text-dark-100">{faq.question}</h3>
                    <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-semibold text-dark-100 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-4">We're here to help.</p>
            <a href="/contact" className="inline-flex items-center px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium transition-all">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
