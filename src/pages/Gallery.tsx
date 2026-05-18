import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

const filters = [
  'All',
  'River Nile Experiences',
  'Tourist Moments',
  'Wildlife Safaris',
  'Gorilla Tracking',
  'Primate Encounters',
  'Safari Adventures',
  'Wildlife',
  'Adventure Tourism',
]

const galleryImages = [
  { src: '/images/gallery-1.jpg', category: 'Wildlife Safaris' },
  { src: '/images/gallery-2.jpg', category: 'Safari Adventures' },
  { src: '/images/gallery-3.jpg', category: 'Tourist Moments' },
  { src: '/images/gallery-4.jpg', category: 'Gorilla Tracking' },
  { src: '/images/gallery-5.jpg', category: 'Wildlife' },
  { src: '/images/gallery-6.jpg', category: 'Tourist Moments' },
  { src: '/images/exp-gorilla.jpg', category: 'Gorilla Tracking' },
  { src: '/images/exp-queen.jpg', category: 'Wildlife Safaris' },
  { src: '/images/exp-raft.jpg', category: 'Adventure Tourism' },
  { src: '/images/exp-chimp.jpg', category: 'Primate Encounters' },
  { src: '/images/exp-murch.jpg', category: 'River Nile Experiences' },
  { src: '/images/dest-bwindi.jpg', category: 'Safari Adventures' },
]

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredImages =
    activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter)

  useGSAP(() => {
    if (!gridRef.current) return
    gsap.from('.gallery-item', {
      opacity: 0, scale: 0.95, duration: 0.6, stagger: { each: 0.08, from: 'random' }, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    })
  }, { scope: gridRef, dependencies: [activeFilter] })

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">Gallery</p>
            <h1 className="animate-item font-display text-3xl sm:text-4xl text-[#1a1a1a] mt-6 max-w-3xl mx-auto leading-tight">
              Browse our curated collection of stunning photos from East African
              safari adventures, wildlife encounters, and unforgettable travel
              moments.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white pt-12">
        <div className="container-main">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 justify-start md:justify-center">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-[#c4703f] text-white border-[#c4703f]'
                    : 'bg-transparent text-[#1a1a1a] border-[#e5e5e5] hover:border-[#c4703f]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white py-12 lg:py-20">
        <div className="container-main">
          <div ref={gridRef} className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((img, i) => (
              <div
                key={`${img.src}-${i}`}
                className="gallery-item break-inside-avoid rounded-lg overflow-hidden group"
              >
                <img
                  src={img.src}
                  alt={`Gallery image ${i + 1}`}
                  className="w-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
          {filteredImages.length === 0 && (
            <p className="text-center text-[#999] py-12">
              No images found for this category.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
