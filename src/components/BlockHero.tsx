"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Reveal from "./Reveal"

export type BlockHeroPhoto = { src: string; alt: string; position?: string }

/**
 * Photo band with a solid navy block overlapping its bottom edge (stacked under the photo on
 * phones). With more than one photo, they crossfade every 6 seconds.
 */
function BlockHero({
  photos,
  eyebrow,
  title,
  description,
  dim = false,
}: {
  photos: BlockHeroPhoto[]
  eyebrow?: string
  title: string
  description?: string
  /** Lay a light dark tint over the photo. */
  dim?: boolean
}) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (photos.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % photos.length), 6000)
    return () => clearInterval(id)
  }, [photos.length])

  return (
    <section className="relative">
      <div className="relative h-[320px] overflow-hidden bg-navy md:h-[480px]">
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={i === active ? photo.alt : ""}
            aria-hidden={i !== active}
            fill
            sizes="100vw"
            priority={i === 0}
            style={{ objectPosition: photo.position ?? "50% 25%" }}
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {dim && <div aria-hidden className="absolute inset-0 bg-black/25" />}
      </div>

      <div className="relative mx-auto flow-root max-w-7xl md:px-10">
        <div className="relative z-10 bg-navy px-6 py-12 text-white md:-mt-[250px] md:min-h-[365px] md:w-[680px] md:px-20 md:py-16">
          <Reveal>
            {eyebrow && (
              <p className="mb-3 text-[16px] font-normal italic leading-[20px] text-white/85">
                {eyebrow}
              </p>
            )}
            <h1 className="text-[40px] font-bold leading-[44px] md:text-[60px] md:leading-[64px]">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-xl text-[18px] leading-[30px] text-white/90">{description}</p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default BlockHero
