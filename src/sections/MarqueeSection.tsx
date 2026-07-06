import { useEffect, useRef, useState } from 'react'
import { MARQUEE_IMAGES } from '../data'

const ROW_1 = MARQUEE_IMAGES.slice(0, 11)
const ROW_2 = MARQUEE_IMAGES.slice(11)

function MarqueeRow({ images, offset, direction }: { images: string[]; offset: number; direction: 1 | -1 }) {
  const tripled = [...images, ...images, ...images]
  const translate = direction === 1 ? offset - 200 : -(offset - 200)

  return (
    <div
      className="flex gap-3"
      style={{ transform: `translateX(${translate}px)`, willChange: 'transform' }}
    >
      {tripled.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          loading="lazy"
          className="rounded-2xl object-cover shrink-0"
          style={{ width: 420, height: 270 }}
        />
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const sectionTop = sectionRef.current.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden"
    >
      <MarqueeRow images={ROW_1} offset={offset} direction={1} />
      <MarqueeRow images={ROW_2} offset={offset} direction={-1} />
    </section>
  )
}
