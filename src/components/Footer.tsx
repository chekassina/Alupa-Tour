import { Link } from 'react-router'
import { MessageCircle } from 'lucide-react'

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/destinations', label: 'Destinations' },
  { path: '/experiences', label: 'Experiences' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/about', label: 'About' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container-main pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Alupa Tour and Travels
            </h3>
            <p className="mt-4 text-sm text-[#999] leading-relaxed">
              Your trusted partner for unforgettable East African safari
              experiences.
            </p>
            <p className="mt-4 text-sm text-[#999]">
              Registered with Uganda Registration Services Bureau and Uganda
              Tourism Board
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="section-label text-[#8b7355] mb-6">Quick Links</p>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-white hover:text-[#c4703f] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label text-[#8b7355] mb-6">Contact Us</p>
            <div className="flex flex-col gap-3 text-sm text-white">
              <p>Phone / WhatsApp: 0756445581</p>
              <p>Location: Mukono, Kayunga Road, Uganda</p>
              <a
                href="https://wa.me/256756445581"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#c4703f] hover:underline mt-2"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-xs text-[#999] text-center">
            &copy; 2026 Alupa Tour and Travels. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
