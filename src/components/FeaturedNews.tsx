import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import { getPostsPage, WP_CATEGORY } from "@/lib/wordpress"

/** Homepage news (harvard.edu style): one lead story with a large photo on the left, the next
 * four stories as a divided list with thumbnails on the right, on the brand navy band. */
async function FeaturedNews() {
  const { posts } = await getPostsPage(WP_CATEGORY.news, 1, 5)
  if (posts.length === 0) return null
  const [lead, ...rest] = posts

  return (
    <section className="bg-navy px-6 py-16 text-white md:px-10 md:py-24">
      <div className="mx-auto max-w-[1536px]">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <h2 className="text-[40px] font-bold leading-none md:text-[52px]">Latest news</h2>
            <Link
              href="/news"
              className="group inline-flex items-center gap-2 text-[17px] font-medium text-white underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              View all news
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.25} />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,61fr)_minmax(0,39fr)] lg:gap-9">
          {/* Lead story */}
          <Reveal>
            <Link href={`/news/${lead.slug}`} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden bg-white/5">
                <Image
                  src={lead.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-8 text-[28px] font-normal leading-[34px] decoration-1 underline-offset-[6px] group-hover:underline md:text-[36px] md:leading-[44px]">
                {lead.title}
              </h3>
              {lead.excerpt && (
                <p className="mt-6 max-w-[900px] text-[18px] leading-[28px] text-white/85">{lead.excerpt}</p>
              )}
            </Link>
          </Reveal>

          {/* Next four stories */}
          <ul className="border-white/25 lg:-mt-0">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={120 + i * 100}>
                <li className={`border-b border-white/25 pb-6 ${i === 0 ? "" : "pt-6"}`}>
                  <Link
                    href={`/news/${post.slug}`}
                    className="group grid grid-cols-[minmax(0,1fr)_96px] gap-6 sm:grid-cols-[minmax(0,1fr)_124px]"
                  >
                    <div>
                      <h3 className="line-clamp-3 text-[17px] font-bold leading-[25px] decoration-1 underline-offset-4 group-hover:underline md:text-[18px] md:leading-[26px]">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 line-clamp-3 text-[16px] leading-[26px] text-white/80">{post.excerpt}</p>
                      )}
                    </div>
                    <div className="relative mt-1 aspect-[4/3] overflow-hidden bg-white/5">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="124px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default FeaturedNews
