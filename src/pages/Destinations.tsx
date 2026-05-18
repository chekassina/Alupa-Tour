import { useRef } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

const destinations = [
  {
    park: 'Bwindi Impenetrable National Park',
    country: 'Uganda',
    image: '/images/dest-bwindi.jpg',
    description:
      "A UNESCO World Heritage site renowned for its exceptional biodiversity, particularly its population of mountain gorillas. The park's dense, ancient rainforest is a haven for various primate species, forest elephants, and a rich array of birds. Trekking through its misty trails to encounter gorillas in their natural habitat is an unforgettable experience.",
    bestTime:
      'June to August and December to February (dry seasons for easier trekking).',
  },
  {
    park: 'Maasai Mara National Reserve',
    country: 'Kenya',
    image: '/images/dest-masai.jpg',
    description:
      "One of Africa's greatest wildlife reserves, famous for its exceptional population of lions, leopards, cheetahs, and elephants. It is most celebrated for the annual Great Migration, where millions of wildebeest, zebras, and gazelles cross the Mara River in search of greener pastures, a spectacular natural event.",
    bestTime:
      'July to October (for the Great Migration) and December to February (for excellent wildlife viewing).',
  },
  {
    park: 'Serengeti National Park',
    country: 'Tanzania',
    image: '/images/dest-serengeti.jpg',
    description:
      'An iconic national park, the Serengeti is synonymous with African safari. Its vast plains are home to the largest terrestrial mammal migration in the world, the Great Migration, and boast an incredibly high concentration of predators. The diverse landscapes range from grasslands to riverine forests, supporting a rich ecosystem.',
    bestTime:
      'June to October (for the Great Migration and general wildlife viewing) and January to February (for wildebeest calving season).',
  },
]

export default function Destinations() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return
    gsap.from('.dest-detail-card', {
      opacity: 0, y: 40, duration: 0.8, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, { scope: sectionRef })

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">Destinations</p>
            <h1 className="animate-item font-display text-3xl sm:text-4xl text-[#1a1a1a] mt-6 max-w-3xl mx-auto leading-tight">
              Explore the stunning destinations across Uganda, Kenya, and
              Tanzania. Each location offers unique experiences and unforgettable
              adventures.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Destinations List */}
      <section className="bg-white py-20 lg:py-32" ref={sectionRef}>
        <div className="container-main max-w-[1000px]">
          <div className="space-y-16">
            {destinations.map((dest, index) => (
              <div
                key={dest.park}
                className={`dest-detail-card grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pb-16 border-b border-[#e5e5e5] ${
                  index % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.park}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
                    />
                  </div>
                </div>
                <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="font-display text-3xl lg:text-4xl text-[#1a1a1a]">
                    {dest.park}
                  </h2>
                  <p className="section-label text-[#c4703f] mt-3">
                    {dest.country}
                  </p>
                  <p className="mt-6 text-[#555] leading-relaxed">
                    {dest.description}
                  </p>
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-[#1a1a1a]">
                      Best time to visit:
                    </p>
                    <p className="mt-1 text-sm text-[#555]">{dest.bestTime}</p>
                  </div>
                  <Link
                    to="/experiences"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4703f] hover:underline mt-6"
                  >
                    View Experiences
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
