import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#064A22] via-[#085729] to-[#043819] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block bg-white rounded-xl px-3.5 py-2 shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src={logo}
                alt="RADKART Medical Imaging"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#CBE7D5] leading-relaxed max-w-xs">
              Imaging Technology. Trusted Solutions. Empowering hospitals and diagnostic centers with reliable medical imaging systems.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#D6EFE0]">
              <li>
                <Link to="/" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Products */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white mb-4">Our Products</h3>
            <ul className="space-y-2.5 text-sm text-[#D6EFE0]">
              <li>
                <Link
                  to="/products?category=mri"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  MRI Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=ct"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  CT Scan Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=xray"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  X-Ray Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=ultrasound"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Ultrasound Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us + Socials */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white mb-4">Contact Us</h3>
              <ul className="space-y-3 text-sm text-[#D6EFE0]">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#9CE3B6] shrink-0" />
                  <a href="tel:+919876543210" className="hover:text-white transition-colors">
                    +91 98765 43210
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#9CE3B6] shrink-0" />
                  <a href="mailto:info@radkart.com" className="hover:text-white transition-colors">
                    info@radkart.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#9CE3B6] shrink-0" />
                  <span>Mumbai, India</span>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#DCEFE3] text-[#074D23] flex items-center justify-center hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#DCEFE3] text-[#074D23] flex items-center justify-center hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
                </svg>
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#DCEFE3] text-[#074D23] flex items-center justify-center hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15 bg-[#043618]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#BCE0CA]">
          <p>© {new Date().getFullYear()} RADKART Medical Imaging. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Designed for Better Healthcare
            <Heart className="w-3.5 h-3.5 text-[#8CE6AF]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
