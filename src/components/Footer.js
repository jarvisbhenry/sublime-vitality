import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-dark-100 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SV</span>
              </div>
              <span className="text-xl font-semibold">Sublime Vitality</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium US-based RX-quality peptides. FDA Section 503A compliant.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/products/tirzepatide" className="hover:text-primary-400 transition-colors">Tirzepatide</Link></li>
              <li><Link href="/products/semaglutide" className="hover:text-primary-400 transition-colors">Semaglutide</Link></li>
              <li><Link href="/products/bpc-157" className="hover:text-primary-400 transition-colors">BPC-157</Link></li>
              <li><Link href="/products/ghk-cu" className="hover:text-primary-400 transition-colors">GHK-Cu</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quality Assurance</h4>
            <p className="text-gray-400 text-sm">
              Every batch comes with a Certificate of Analysis (COA). Made in FDA-registered facilities.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sublime Vitality. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
