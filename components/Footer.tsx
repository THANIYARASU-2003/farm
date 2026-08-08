export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-green-800 to-green-900 text-white">
      {/* Main Footer */}
      <div className="px-4 md:px-8 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-green-700 pb-8">
          {/* Left - Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
              <span>ℹ️</span>
              <span className="text-sm font-semibold">Info@orchards.so Rd. Hogan</span>
            </div>
            <p className="text-green-200 text-xs">Golden Harvest Premium Fruits<br/>Direct from farms to your doorstep</p>
          </div>

          {/* Center - Call */}
          <div className="text-center">
            <div className="flex items-center gap-2 mb-3 justify-center">
              <span>📧</span>
              <a href="tel:+912733311500" className="text-sm font-semibold hover:text-yellow-300 transition-colors">
                Call us +91 27 3311 500
              </a>
            </div>
            <p className="text-green-200 text-xs">Available 24/7 for orders and support</p>
          </div>

          {/* Right - Website */}
          <div className="text-center md:text-right">
            <div className="flex items-center gap-2 mb-3 justify-center md:justify-end">
              <span>🌐</span>
              <a href="https://www.goldenharvest.com" className="text-sm font-semibold hover:text-yellow-300 transition-colors">
                www.goldenharvest.com
              </a>
            </div>
            <p className="text-green-200 text-xs">Shop online for premium mangoes</p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="max-w-7xl mx-auto py-6 text-center">
          <p className="text-green-300 text-xs">
            © {new Date().getFullYear()} Golden Harvest. All rights reserved. | Fresh Mangoes | Happy Families
          </p>
        </div>
      </div>
    </footer>
  );
}
