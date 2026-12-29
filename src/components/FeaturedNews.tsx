import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import { getPostsPage, WP_CATEGORY } from "@/lib/wordpress"

/** Homepage news (altschoolafrica.com style), on white: one lead story with its headline laid
 * over the photo on a dark fade, and the next three as rows with a large thumbnail and date. */
async function FeaturedNews() {
  const { posts } = await getPostsPage(WP_CATEGORY.news, 1, 4)
  if (posts.length === 0) return null
  const [lead, ...rest] = posts

  return (
    <section className="bg-white px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-12">
            <h2 className="text-[36px] font-bold leading-tight text-navy md:text-[48px]">Latest news</h2>
            <Link
              href="/news"
              className="group inline-flex items-center gap-2 border-l-[6px] border-gold bg-navy px-6 py-3 text-[16px] font-bold text-white transition-colors hover:bg-navy-light [font-family:var(--font-milliard)]"
            >
              View more
              <ArrowRight className="h-4 w-4 transition-[translate] duration-300 group-hover:translate-x-1" strokeWidth={2.25} />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:gap-8">
          {/* Lead story: headline over the photo */}
          <Reveal className="h-full">
            <Link
              href={`/news/${lead.slug}`}
              className="group relative flex aspect-[4/5] h-full min-h-[420px] flex-col justify-end overflow-hidden bg-navy sm:aspect-[4/3] lg:aspect-auto"
            >
              <Image
                src={lead.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/0"
              />
              <div className="relative p-6 text-white md:p-10">
                <p className="text-[15px] font-medium text-white/85">{lead.date}</p>
                <h3 className="mt-3 line-clamp-2 text-[26px] font-bold leading-[32px] decoration-2 underline-offset-[6px] group-hover:underline md:text-[34px] md:leading-[42px]">
                  {lead.title}
                </h3>
                {lead.excerpt && (
                  <p className="mt-4 line-clamp-2 text-[17px] leading-[27px] text-white/85">{lead.excerpt}</p>
                )}
              </div>
            </Link>
          </Reveal>

          {/* Next three stories */}
          <ul className="flex flex-col gap-8">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={120 + i * 100}>
                <li>
                  <Link
                    href={`/news/${post.slug}`}
                    className="group grid grid-cols-[120px_minmax(0,1fr)] items-start gap-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[9/7]">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 220px, 120px"
                        className="object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-dark/60">{post.date}</p>
                      <h3 className="mt-2 line-clamp-2 text-[18px] font-bold leading-[26px] text-dark decoration-gold decoration-2 underline-offset-4 group-hover:underline md:text-[21px] md:leading-[29px]">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 line-clamp-2 hidden text-[16px] leading-[25px] text-dark/70 sm:block">
                          {post.excerpt}
                        </p>
                      )}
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
