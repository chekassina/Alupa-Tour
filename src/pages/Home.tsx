import { useRef } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Star,
  ArrowRight,
  Play,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  MessageCircle,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

/* ─────────────── Hero Section ─────────────── */
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!heroRef.current) return
    const tl = gsap.timeline()
    tl.from('.hero-label', { opacity: 0, y: 30, duration: 0.8, delay: 0.3, ease: 'power3.out' })
      .from('.hero-headline', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .from('.hero-cta', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
  }, { scope: heroRef })

  return (
    <section ref={heroRef} className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-savanna.jpg"
          alt="African savanna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(26,26,26,0.45)]" />
      </div>
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="hero-label section-label text-[#c4703f] mb-6">
          Alupa Tour and Travels
        </p>
        <h1 className="hero-headline font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-normal leading-[1.05] tracking-tight">
          The Zen of
          <br />
          Exploration
        </h1>
        <p className="hero-subtitle mt-6 text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Discover the raw beauty, adventure, and culture of East Africa.
          Unforgettable safari experiences across Uganda, Kenya, and Tanzania.
        </p>
        <div className="hero-cta mt-10">
          <Link to="/contact" className="btn-primary">
            Book Journey
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Philosophy Section ─────────────── */
function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return
    gsap.from('.phil-left .animate-item', {
      opacity: 0, x: -30, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
    gsap.from('.phil-image', {
      opacity: 0, scale: 0.95, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="bg-[#f5f0e8] py-20 lg:py-32">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          <div className="phil-left">
            <p className="animate-item section-label mb-4">Our Philosophy</p>
            <h2 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] leading-tight">
              Reliable services.
              <br />
              Memorable journeys.
            </h2>
            <p className="animate-item mt-6 text-base text-[#555] leading-relaxed">
              Alupa Tour and Travels is a fully registered tour and safari
              company based in Mukono, Uganda. We specialize in wildlife safaris,
              cultural tours, adventure activities, and customized travel
              experiences across East Africa.
            </p>
            <div className="mt-10 space-y-8">
              <div className="animate-item">
                <h3 className="font-display text-xl font-semibold text-[#1a1a1a]">
                  Our Mission
                </h3>
                <p className="mt-2 text-[#555] leading-relaxed">
                  To provide affordable, safe, and unforgettable travel
                  experiences while promoting sustainable tourism and community
                  development.
                </p>
              </div>
              <div className="animate-item">
                <h3 className="font-display text-xl font-semibold text-[#1a1a1a]">
                  Community Impact
                </h3>
                <p className="mt-2 text-[#555] leading-relaxed">
                  We believe in giving back. Part of our proceeds supports
                  vulnerable children within the community through education and
                  welfare programs.
                </p>
              </div>
            </div>
          </div>
          <div className="phil-image">
            <img
              src="/images/philosophy-safari.jpg"
              alt="Safari guide"
              className="w-full h-[500px] lg:h-[650px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Video Gallery Section ─────────────── */
function VideoGallerySection() {
  const videos = [
    {
      title: 'Rhino Tracking Adventure',
      desc: "Experience an unforgettable rhino tracking adventure through Uganda's pristine wilderness.",
      thumbnail: '/images/video-rhino.jpg',
    videoUrl: '/videos/rhino.mp4',
    },
    {
      title: 'River Nile Cruise',
      desc: 'Cruise along the legendary River Nile and witness stunning landscapes and wildlife.',
      thumbnail: '/images/video-rhino.jpg',
    videoUrl: '/videos/rhino.mp4',
    },
    {
      title: 'Wetlands Adventure',
      desc: "Explore Uganda's breathtaking wetlands by boat, discovering unique bird species and wildlife.",
      thumbnail: '/images/video-wetland.jpg',
    videoUrl: '/videos/wetland.mp4',
    },
  ]

  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-main">
        <AnimatedSection className="text-center">
          <p className="animate-item section-label">Video Gallery</p>
          <h2 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
            Watch Our Travel Experiences
          </h2>
          <p className="animate-item mt-4 text-[#555] max-w-2xl mx-auto">
            Explore Uganda through the lens of our featured travel experiences.
            Watch real moments from our safari adventures and unforgettable
            journeys.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video.title} className="animate-item group cursor-pointer">
              <div className="relative aspect-video rounded-lg overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Play size={24} className="text-[#1a1a1a] ml-1" fill="#1a1a1a" />
                  </div>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1a1a1a]">
                {video.title}
              </h3>
              <p className="mt-2 text-sm text-[#555]">{video.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4703f] hover:underline"
          >
            View All Videos
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Destinations Preview ─────────────── */
function DestinationsPreview() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return
    gsap.from('.dest-card', {
      opacity: 0, scale: 0.9, duration: 0.8, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, { scope: sectionRef })

  const destinations = [
    {
      country: 'Uganda',
      park: 'Bwindi Impenetrable National Park',
      image: '/images/dest-bwindi.jpg',
    },
    {
      country: 'Kenya',
      park: 'Maasai Mara National Reserve',
      image: '/images/dest-masai.jpg',
    },
    {
      country: 'Tanzania',
      park: 'Serengeti National Park',
      image: '/images/dest-serengeti.jpg',
    },
  ]

  return (
    <section ref={sectionRef} className="bg-[#f7f7f7] py-20 lg:py-32">
      <div className="container-main">
        <div className="text-center mb-16">
          <p className="section-label">Explore</p>
          <h2 className="font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
            Destinations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <Link
              key={dest.park}
              to="/destinations"
              className="dest-card group"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.park}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </div>
              <p className="section-label text-[#c4703f] mt-5">{dest.country}</p>
              <h3 className="font-display text-xl text-[#1a1a1a] mt-2">
                {dest.park}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Experiences Preview ─────────────── */
function ExperiencesPreview() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return
    gsap.from('.exp-row', {
      opacity: 0, x: -40, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, { scope: sectionRef })

  const experiences = [
    {
      num: '01',
      duration: '1 Day',
      title: 'Gorilla Tracking in Bwindi',
      desc: 'Embark on an unforgettable journey into the dense forests of Bwindi Impenetrable National Park to encounter the majestic mountain gorillas in their natural habitat. This once-in-a-lifetime experience offers a profound connection with nature.',
    },
    {
      num: '02',
      duration: '3 Days',
      title: 'Queen Elizabeth Wildlife Safari',
      desc: 'Explore the diverse ecosystems of Queen Elizabeth National Park, home to the famous tree-climbing lions, elephants, buffaloes, and a myriad of bird species. Enjoy game drives and a boat cruise on the Kazinga Channel.',
    },
    {
      num: '03',
      duration: 'Full-Day',
      title: 'White Water Rafting on the Nile',
      desc: 'Experience the thrill of white water rafting on the mighty River Nile, near its source in Jinja. Choose from half-day or full-day adventures, tackling exhilarating rapids suitable for both beginners and experienced rafters.',
    },
    {
      num: '04',
      duration: 'Full-Day',
      title: 'Chimpanzee Habituation Experience',
      desc: 'Spend a full day with a chimpanzee community in Kibale National Park, observing their daily routines, feeding, and social interactions. This immersive experience offers a deeper insight into primate behavior.',
    },
    {
      num: '05',
      duration: 'Half-Day',
      title: 'Murchison Falls Boat Safari',
      desc: 'Discover the power of the Nile River as it squeezes through a 7-meter gorge, creating the spectacular Murchison Falls. Enjoy a boat safari to the bottom of the falls, spotting hippos, crocodiles, and various birdlife along the banks.',
    },
  ]

  return (
    <section ref={sectionRef} className="bg-[#f5f0e8] py-20 lg:py-32">
      <div className="container-main">
        <div className="text-center mb-16">
          <p className="section-label">Curated Journeys</p>
          <h2 className="font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
            Safari & Experiences
          </h2>
        </div>

        <div className="max-w-[900px] mx-auto">
          {experiences.map((exp) => (
            <div
              key={exp.num}
              className="exp-row flex flex-col sm:flex-row sm:items-center gap-4 py-10 border-b border-[#e5e5e5]"
            >
              <div className="flex items-center gap-4 sm:w-32 shrink-0">
                <span className="text-sm text-[#8b7355]">{exp.num}</span>
                <span className="text-sm text-[#999]">{exp.duration}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#1a1a1a]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-[#555] text-sm sm:text-base leading-relaxed">
                  {exp.desc}
                </p>
              </div>
              <Link
                to="/experiences"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#c4703f] hover:underline shrink-0"
              >
                Discover
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Gallery Preview ─────────────── */
function GalleryPreview() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return
    gsap.from('.gallery-img', {
      opacity: 0, scale: 0.95, duration: 0.8, stagger: { each: 0.1, from: 'random' }, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, { scope: sectionRef })

  const images = [
    '/images/gallery-1.jpg',
    '/images/gallery-2.jpg',
    '/images/gallery-3.jpg',
    '/images/gallery-4.jpg',
    '/images/gallery-5.jpg',
    '/images/gallery-6.jpg',
  ]

  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-main">
        <AnimatedSection className="text-center">
          <p className="animate-item section-label">Visuals</p>
          <h2 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
            Moments Captured
          </h2>
          <p className="animate-item mt-6 font-display text-xl sm:text-2xl italic text-[#999]">
            &ldquo;The gladdest moment in human life is a departure into unknown
            lands.&rdquo;
          </p>
        </AnimatedSection>

        <div ref={sectionRef} className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <div
              key={i}
              className={`gallery-img rounded-lg overflow-hidden ${
                i === 0 || i === 3 ? 'row-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={`Safari moment ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4703f] hover:underline"
          >
            Full Gallery
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Testimonials Section ─────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      stars: 5,
      quote:
        "Our safari in the Serengeti was absolutely breathtaking! Every detail was perfectly handled, from the luxurious accommodations to the knowledgeable guides. We saw the 'Big Five' and countless other animals. An unforgettable experience!",
      name: 'Sarah M.',
      location: 'London, UK',
    },
    {
      stars: 4,
      quote:
        'The Kilimanjaro trek was challenging but incredibly rewarding. Our guides were exceptional, providing constant encouragement and ensuring our safety. The views from the summit were out of this world. Highly recommend this adventure!',
      name: 'David & Emily R.',
      location: 'New York, USA',
    },
    {
      stars: 5,
      quote:
        'We had an amazing time on the cultural tour of Zanzibar. The spice farm visit was fascinating, and the Stone Town exploration was rich with history. The local cuisine was a highlight! A perfect blend of relaxation and discovery.',
      name: 'Chen L.',
      location: 'Beijing, China',
    },
  ]

  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-32">
      <div className="container-main">
        <AnimatedSection className="text-center mb-16">
          <p className="animate-item section-label">Traveler Voices</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="animate-item bg-white rounded-xl p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className={
                      j < t.stars ? 'text-[#c4703f] fill-[#c4703f]' : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <p className="mt-6 text-base text-[#1a1a1a] italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-6 font-semibold text-[#1a1a1a]">{t.name}</p>
              <p className="text-sm text-[#999]">{t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Contact/Booking Section ─────────────── */
function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you! Your booking request has been submitted. We will contact you soon.')
  }

  return (
    <section id="booking" className="bg-[#1a1a1a] py-20 lg:py-32">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16">
          {/* Form */}
          <AnimatedSection>
            <h2 className="animate-item font-display text-4xl lg:text-5xl text-white">
              Begin Your Journey
            </h2>
            <p className="animate-item mt-4 text-base text-[#999]">
              Ready to explore East Africa? Fill out the form below to plan your
              custom safari experience.
            </p>
            <form onSubmit={handleSubmit} className="animate-item mt-10 space-y-5">
              <input
                type="text"
                placeholder="Full Name *"
                required
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number *"
                required
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address *"
                required
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
              />
              <select
                required
                defaultValue=""
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm focus:border-[#c4703f] focus:outline-none transition-colors appearance-none"
              >
                <option value="" disabled className="text-[#1a1a1a]">
                  Select a destination
                </option>
                <option value="Uganda" className="text-[#1a1a1a]">Uganda</option>
                <option value="Kenya" className="text-[#1a1a1a]">Kenya</option>
                <option value="Tanzania" className="text-[#1a1a1a]">Tanzania</option>
                <option value="Multiple" className="text-[#1a1a1a]">Multiple Destinations</option>
              </select>
              <input
                type="date"
                placeholder="Travel Date *"
                required
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
              />
              <input
                type="number"
                placeholder="Number of People *"
                required
                min={1}
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors"
              />
              <textarea
                rows={4}
                placeholder="Message / Special Request"
                className="w-full bg-white/5 border border-white/15 rounded px-4 py-4 text-white text-sm placeholder:text-[#999] focus:border-[#c4703f] focus:outline-none transition-colors resize-none"
              />
              <button type="submit" className="btn-primary w-full">
                Submit Booking Request
              </button>
            </form>
          </AnimatedSection>

          {/* Contact Info */}
          <div className="lg:pl-8">
            <a
              href="https://wa.me/256756445581?text=Hello, I would like to book a safari."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white text-sm font-semibold rounded hover:bg-[#1da851] transition-all duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
              Book on WhatsApp
            </a>

            <div className="mt-12 space-y-8">
              <div>
                <p className="section-label text-[#8b7355]">Direct Contact</p>
                <p className="section-label text-[#999] mt-4">WhatsApp / Phone</p>
                <a
                  href="https://wa.me/256756445581"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-lg text-white hover:text-[#c4703f] transition-colors flex items-center gap-2"
                >
                  <Phone size={18} />
                  0756445581
                </a>
              </div>

              <div>
                <p className="section-label text-[#999]">Headquarters</p>
                <p className="mt-1 text-base text-white flex items-start gap-2">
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
                  className="mt-1 text-base text-white hover:text-[#c4703f] transition-colors flex items-center gap-2"
                >
                  <Mail size={18} />
                  alupatourandtravels@gmail.com
                </a>
              </div>

              <div>
                <p className="section-label text-[#999]">Registered With</p>
                <div className="mt-2 space-y-2">
                  <p className="text-sm text-[#999] flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#4a7c59]" />
                    Uganda Registration Services Bureau
                  </p>
                  <p className="text-sm text-[#999] flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#4a7c59]" />
                    Uganda Tourism Board
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Home Page ─────────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <VideoGallerySection />
      <DestinationsPreview />
      <ExperiencesPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
