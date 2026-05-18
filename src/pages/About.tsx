import { CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">About</p>
            <h1 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
              About Alupa Tour and Travels
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Company Info */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <p className="animate-item text-lg text-[#1a1a1a] leading-relaxed">
                Alupa Tour and Travels is a professional tour and safari company
                located in Mukono, Uganda. We provide memorable travel
                experiences across East Africa, helping tourists explore nature,
                wildlife, culture, and adventure.
              </p>

              <div className="animate-item mt-10">
                <h3 className="font-display text-2xl text-[#1a1a1a]">
                  Registration & Credentials
                </h3>
                <p className="mt-4 text-[#555]">We are registered with:</p>
                <div className="mt-4 space-y-3">
                  <p className="text-base text-[#1a1a1a] flex items-center gap-3">
                    <CheckCircle size={18} className="text-[#4a7c59] shrink-0" />
                    Uganda Registration Services Bureau
                  </p>
                  <p className="text-base text-[#1a1a1a] flex items-center gap-3">
                    <CheckCircle size={18} className="text-[#4a7c59] shrink-0" />
                    Uganda Tourism Board
                  </p>
                </div>
                <p className="animate-item mt-6 text-[#555] leading-relaxed">
                  For over years, we have built strong relationships with our
                  clients by offering reliable services, exciting destinations,
                  and excellent customer care. Our mission is to promote tourism
                  while creating positive social impact in communities.
                </p>
              </div>
            </AnimatedSection>

            <div className="rounded-xl overflow-hidden">
              <img
                src="/images/about-team.jpg"
                alt="Safari team"
                className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#f7f7f7] py-20 lg:py-32">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <AnimatedSection>
              <h3 className="animate-item font-display text-2xl text-[#1a1a1a]">
                Our Vision
              </h3>
              <p className="animate-item mt-4 text-lg text-[#555] leading-relaxed">
                To become one of the leading and most trusted tour and travel
                companies in East Africa.
              </p>
            </AnimatedSection>

            <AnimatedSection>
              <h3 className="animate-item font-display text-2xl text-[#1a1a1a]">
                Our Mission
              </h3>
              <p className="animate-item mt-4 text-lg text-[#555] leading-relaxed">
                To provide affordable, safe, and unforgettable travel
                experiences while promoting sustainable tourism and community
                development.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Community Support */}
      <section className="bg-[#f5f0e8] py-20 lg:py-32">
        <div className="container-main max-w-[700px] text-center">
          <AnimatedSection>
            <h3 className="animate-item font-display text-2xl text-[#1a1a1a]">
              Community Support
            </h3>
            <p className="animate-item mt-4 text-lg text-[#555] leading-relaxed">
              At Alupa Tour and Travels, we believe in giving back to society.
              Part of our proceeds supports vulnerable children within the
              community through education and welfare support programs.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
