
import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Play, X } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

const videos = [
  {
    title: 'Rhino Tracking Adventure in Uganda',
    description:
      "Experience an unforgettable rhino tracking adventure through Uganda's pristine wilderness.",
    thumbnail: '/images/video-rhino.jpg',
    videoUrl: '/videos/rhino.mp4',
  },
  {
    title: 'River Nile Boat Cruise Experience',
    description:
      'Cruise along the legendary River Nile and witness stunning landscapes.',
    thumbnail: '/images/video-nile.jpg',
    videoUrl: '/videos/nile.mp4',
  },
  {
    title: "Nature Boat Adventure Through Uganda's Wetlands",
    description:
      "Explore Uganda's breathtaking wetlands by boat.",
    thumbnail: '/images/video-wetland.jpg',
    videoUrl: '/videos/wetland.mp4',
  },
  {
    title: 'Wetland Boat Safari Adventure',
    description:
      "Embark on an exciting safari adventure through Uganda's wetlands.",
    thumbnail: '/images/gallery-8.jpg',
    videoUrl: '/videos/wetland.mp4',
  },
  {
    title: 'Elephant Safari Encounters in the Wild',
    description:
      'Witness the majesty of African elephants in their natural habitat.',
    thumbnail: '/images/gallery-8.jpg',
    videoUrl: '/videos/wetland.mp4',
  },
]

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState<{
    title: string
    videoUrl: string
  } | null>(null)

  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!gridRef.current) return

      gsap.from('.video-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      })
    },
    { scope: gridRef }
  )

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">
              Adventure Videos
            </p>

            <h1 className="animate-item font-display text-3xl sm:text-4xl text-[#1a1a1a] mt-6 max-w-3xl mx-auto leading-tight">
              Immerse yourself in the stunning visuals of East African safaris,
              wildlife encounters, and unforgettable travel experiences.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container-main max-w-[1100px]">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {videos.map((video) => (
              <div
                key={video.title}
                className="video-card group"
              >
                {/* Video Thumbnail */}
                <div
                  className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
                  onClick={() =>
                    setActiveVideo({
                      title: video.title,
                      videoUrl: video.videoUrl,
                    })
                  }
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <Play
                        size={30}
                        className="text-[#1a1a1a] ml-1"
                        fill="#1a1a1a"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-5">
                  <h3 className="text-2xl font-semibold text-[#1a1a1a]">
                    {video.title}
                  </h3>

                  <p className="mt-3 text-[#555] leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white hover:text-[#c4703f] transition-colors duration-300"
            onClick={() => setActiveVideo(null)}
          >
            <X size={34} />
          </button>

          {/* Modal Content */}
          <div
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={activeVideo.videoUrl}
              controls
              autoPlay
              className="w-full rounded-2xl shadow-2xl"
            />

            <h3 className="text-white text-2xl font-semibold mt-5">
              {activeVideo.title}
            </h3>
          </div>
        </div>
      )}
    </>
  )
}
