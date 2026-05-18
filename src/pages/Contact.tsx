import AnimatedSection from '../components/AnimatedSection'
import {
  MessageCircle,
  Phone,
  MapPin,
  Mail,
  CheckCircle,
} from 'lucide-react'

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you! Your booking request has been submitted. We will contact you soon.')
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">Contact</p>
            <h1 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
              Begin Your Journey
            </h1>
            <p className="animate-item mt-4 text-[#555] max-w-xl mx-auto">
              Ready to explore East Africa? Get in touch to plan your custom
              safari experience.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16">
            {/* Form */}
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="animate-item space-y-5">
                <input
                  type="text"
                  placeholder="Full Name *"
                  required
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp Number *"
                  required
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
                />
                <select
                  required
                  defaultValue=""
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm focus:border-[#c4703f] focus:outline-none transition-colors appearance-none"
                >
                  <option value="" disabled>
                    Select a destination
                  </option>
                  <option value="Uganda">Uganda</option>
                  <option value="Kenya">Kenya</option>
                  <option value="Tanzania">Tanzania</option>
                  <option value="Multiple">Multiple Destinations</option>
                </select>
                <input
                  type="date"
                  required
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm focus:border-[#c4703f] focus:outline-none transition-colors"
                />
                <input
                  type="number"
                  placeholder="Number of People *"
                  required
                  min={1}
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
                />
                <textarea
                  rows={4}
                  placeholder="Message / Special Request"
                  className="w-full bg-[#f7f7f7] border border-[#e5e5e5] rounded px-4 py-4 text-[#1a1a1a] text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors resize-none"
                />
                <button type="submit" className="btn-primary w-full">
                  Submit Booking Request
                </button>
              </form>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection className="lg:pl-8">
              <div className="animate-item">
                <a
                  href="https://wa.me/256756445581?text=Hello, I would like to book a safari."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white text-sm font-semibold rounded hover:bg-[#1da851] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  Book on WhatsApp
                </a>
              </div>

              <div className="animate-item mt-12 space-y-8">
                <div>
                  <p className="section-label text-[#8b7355]">Direct Contact</p>
                  <p className="section-label text-[#999] mt-4">WhatsApp / Phone</p>
                  <a
                    href="https://wa.me/256756445581"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-lg text-[#1a1a1a] hover:text-[#c4703f] transition-colors flex items-center gap-2"
                  >
                    <Phone size={18} />
                    0756445581
                  </a>
                </div>

                <div>
                  <p className="section-label text-[#999]">Headquarters</p>
                  <p className="mt-1 text-base text-[#1a1a1a] flex items-start gap-2">
                    <MapPin size={18} className="shrink-0 mt-0.5" />
                    Mukono, Kayunga Road
                    <br />
                    Uganda, East Africa
                  </p>
                </div>

                <div>
                  <p className="section-label text-[#999]">Email</p>
                  <a
                    href="mailto:alupatourandtravels@gmail.com"
                    className="mt-1 text-base text-[#1a1a1a] hover:text-[#c4703f] transition-colors flex items-center gap-2"
                  >
                    <Mail size={18} />
                    alupatourandtravels@gmail.com
                  </a>
                </div>

                <div>
                  <p className="section-label text-[#999]">Registered With</p>
                  <div className="mt-2 space-y-2">
                    <p className="text-sm text-[#555] flex items-center gap-2">
                      <CheckCircle size={14} className="text-[#4a7c59]" />
                      Uganda Registration Services Bureau
                    </p>
                    <p className="text-sm text-[#555] flex items-center gap-2">
                      <CheckCircle size={14} className="text-[#4a7c59]" />
                      Uganda Tourism Board
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
