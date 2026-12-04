import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import { getPostsPage, WP_CATEGORY } from "@/lib/wordpress"

async function News() {
  const { posts } = await getPostsPage(WP_CATEGORY.news, 1, 3)
  if (posts.length === 0) return null

  return (
    <section className="bg-[#f8f9fb] px-6 py-16 md:px-10">
      <Reveal>
        <div className="mx-auto flex max-w-7xl items-end justify-between">
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-navy">
              Stay informed
            </p>
            <h2 className="text-[40px] font-bold leading-[44px] text-navy md:text-[44px]">
              News &amp; Events
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden items-center gap-1.5 font-semibold text-navy hover:text-gold md:inline-flex"
          >
            All News
            <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
          </Link>
        </div>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-7xl gap-8 md:grid-cols-3">
        {posts.map((item, i) => (
          <Reveal key={item.slug} delay={i * 100} className="h-full">
            <Link
              href={`/news/${item.slug}`}
              className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative mb-4 block aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mb-3 text-sm text-gray-500">{item.date}</p>
              <h3 className="mb-2 line-clamp-3 text-[20px] font-semibold leading-[27px] text-navy group-hover:text-gold">
                {item.title}
              </h3>
              <p className="mb-4 line-clamp-2 text-[14px] leading-[23.1px] text-[#666666]">
                {item.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                Read More
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2.25}
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default News
