import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Calendar } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

gsap.registerPlugin(ScrollTrigger)

const featuredPost = {
  category: 'Safari Guide',
  title: 'The Ultimate Guide to Gorilla Trekking in Uganda',
  excerpt:
    'Everything you need to know about gorilla trekking in Bwindi Impenetrable National Park, from permits and packing lists to what to expect on the trek.',
  date: 'May 10, 2026',
  image: '/images/blog-featured.jpg',
}

const blogPosts = [
  {
    category: 'Travel Tips',
    title: 'Best Time to Visit East Africa for Safari',
    excerpt:
      'A month-by-month breakdown of weather patterns, wildlife migrations, and the optimal times to plan your safari adventure.',
    date: 'May 5, 2026',
    image: '/images/blog-1.jpg',
  },
  {
    category: 'Wildlife',
    title: 'The Big Five: Where to See Them in Uganda',
    excerpt:
      "A guide to spotting lions, elephants, buffaloes, leopards, and rhinos in Uganda's national parks.",
    date: 'April 28, 2026',
    image: '/images/blog-2.jpg',
  },
  {
    category: 'Adventure',
    title: 'White Water Rafting on the Nile: What to Expect',
    excerpt:
      "From grade 5 rapids to calm stretches, discover why the Nile is one of the world's top rafting destinations.",
    date: 'April 20, 2026',
    image: '/images/blog-3.jpg',
  },
  {
    category: 'Culture',
    title: 'Meeting the Maasai: Cultural Experiences in Kenya',
    excerpt:
      'Immerse yourself in Maasai culture with village visits, traditional dances, and artisan workshops.',
    date: 'April 15, 2026',
    image: '/images/blog-4.jpg',
  },
  {
    category: 'Safari Guide',
    title: 'Packing List for Your African Safari',
    excerpt:
      'The essential items you need for a comfortable and safe safari experience in East Africa.',
    date: 'April 8, 2026',
    image: '/images/blog-5.jpg',
  },
  {
    category: 'Conservation',
    title: 'How Tourism Supports Wildlife Conservation',
    excerpt:
      'Learn how responsible safari tourism contributes to protecting endangered species and their habitats.',
    date: 'March 30, 2026',
    image: '/images/blog-6.jpg',
  },
]

export default function Blog() {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!gridRef.current) return
    gsap.from('.blog-card', {
      opacity: 0, y: 40, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    })
  }, { scope: gridRef })

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#f5f0e8] pt-40 pb-20">
        <div className="container-main text-center">
          <AnimatedSection>
            <p className="animate-item section-label">Travel Journal</p>
            <h1 className="animate-item font-display text-4xl lg:text-5xl text-[#1a1a1a] mt-4">
              Stories from the Savanna
            </h1>
            <p className="animate-item mt-4 text-[#555] max-w-2xl mx-auto">
              Travel tips, safari guides, and stories from our adventures across
              East Africa.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Post */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-main max-w-[1100px]">
          <AnimatedSection>
            <div className="animate-item grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8 lg:gap-12 items-center">
              <div className="aspect-video rounded-xl overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
                />
              </div>
              <div>
                <p className="section-label text-[#c4703f]">
                  {featuredPost.category}
                </p>
                <h2 className="font-display text-2xl lg:text-3xl text-[#1a1a1a] mt-3 leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-[#555] leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-[#999]">
                  <Calendar size={14} />
                  {featuredPost.date}
                </div>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#c4703f] hover:underline mt-6">
                  Read More
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="bg-[#f7f7f7] py-20 lg:py-32">
        <div className="container-main max-w-[1100px]">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="blog-card bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden group cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="section-label text-[#c4703f]">{post.category}</p>
                  <h3 className="text-lg font-semibold text-[#1a1a1a] mt-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#555] line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#999]">
                    <Calendar size={12} />
                    {post.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
