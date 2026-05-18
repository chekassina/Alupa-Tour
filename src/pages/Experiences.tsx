import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, ArrowRight } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    title: 'Gorilla Tracking in Bwindi',
    description:
      'Embark on an unforgettable journey into the dense forests of Bwindi Impenetrable National Park to encounter the majestic mountain gorillas in their natural habitat. This once-in-a-lifetime experience offers a profound connection with nature.',
    duration: '1 Day',
    price: '$700',
    image: '/images/exp-gorilla.jpg',
    highlights: 'Close encounter with mountain gorillas, guided forest trek, stunning biodiversity.',
  },
  {
    title: 'Queen Elizabeth Wildlife Safari',
    description:
      'Explore the diverse ecosystems of Queen Elizabeth National Park, home to the famous tree-climbing lions, elephants, buffaloes, and a myriad of bird species. Enjoy game drives and a boat cruise on the Kazinga Channel.',
    duration: '3 Days',
    price: '$950',
    image: '/images/exp-queen.jpg',
    highlights: 'Tree-climbing lions, Kazinga Channel boat cruise, diverse wildlife, expert guides.',
  },
  {
    title: 'White Water Rafting on the Nile',
    description:
      'Experience the thrill of white water rafting on the mighty River Nile, near its source in Jinja. Choose from half-day or full-day adventures, tackling exhilarating rapids suitable for both beginners and experienced rafters.',
    duration: 'Full-Day',
    price: '$140',
    image: '/images/exp-raft.jpg',
    highlights: 'Grade 5 rapids, stunning river scenery, professional guides, safety briefing.',
  },
  {
    title: 'Chimpanzee Habituation Experience',
    description:
      'Spend a full day with a chimpanzee community in Kibale National Park, observing their daily routines, feeding, and social interactions. This immersive experience offers a deeper insight into primate behavior.',
    duration: 'Full-Day',
    price: '$250',
    image: '/images/exp-chimp.jpg',
    highlights: 'Extended time with chimpanzees, expert primatologist guides, forest trekking.',
  },
  {
    title: 'Murchison Falls Boat Safari',
    description:
      'Discover the power of the Nile River as it squeezes through a 7-meter gorge, creating the spectacular Murchison Falls. Enjoy a boat safari to the bottom of the falls, spotting hippos, crocodiles, and various birdlife along the banks.',
    duration: 'Half-Day',
    price: '$80',
    image: '/images/exp-murch.jpg',
    highlights: 'View Murchison Falls from below, abundant aquatic wildlife, birdwatching opportunities.',
  },
]

export default function Experiences() {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!gridRef.current) return
    gsap.from('.exp-card', {
      opacity: 0, y: 40, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    })
  }, { scope: gridRef })

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">Safari & Travel Experiences</p>
            <h1 className="animate-item font-display text-3xl sm:text-4xl text-[#1a1a1a] mt-6 max-w-3xl mx-auto leading-tight">
              Discover unique safari and travel experiences across East Africa.
              From gorilla tracking to river adventures, we offer unforgettable
              journeys.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container-main max-w-[1100px]">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="exp-card bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-[#1a1a1a]">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-[#555] text-sm leading-relaxed line-clamp-3">
                    {exp.description}
                  </p>
                  <div className="mt-4 text-sm text-[#555]">
                    <span className="font-medium">Highlights:</span> {exp.highlights}
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-[#555]">
                      <Clock size={14} />
                      <span>Duration: {exp.duration}</span>
                    </div>
                    <span className="text-base font-semibold text-[#c4703f]">
                      From {exp.price}
                    </span>
                  </div>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#c4703f] hover:underline mt-4"
                  >
                    Book This Experience
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
