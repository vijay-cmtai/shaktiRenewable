import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
                <span className="text-lg font-bold text-white">S</span>
              </div>
              <span className="text-lg font-bold text-white">
                Shakti Energy
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Empowering the future with renewable and magnetic energy
              solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-bold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-emerald-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/technology"
                  className="transition-colors hover:text-emerald-400"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-emerald-400"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/applications"
                  className="transition-colors hover:text-emerald-400"
                >
                  Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-bold text-white">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Hyderabad, India</li>
              <li>
                <a
                  href="tel:+91"
                  className="transition-colors hover:text-emerald-400"
                >
                  +91 (Coming Soon)
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shaktienergy.com"
                  className="transition-colors hover:text-emerald-400"
                >
                  info@shaktienergy.com
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="mb-4 font-bold text-white">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-emerald-400"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-emerald-400"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-emerald-400"
                >
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2025 Shakti Renewable Energy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
