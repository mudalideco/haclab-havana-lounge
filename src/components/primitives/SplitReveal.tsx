'use client'
import { useEffect, useRef } from 'react'
import SplitType from 'split-type'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SplitRevealProps {
  children: string
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p'
  type?: 'chars' | 'words' | 'lines'
  stagger?: number
  duration?: number
  ease?: string
  className?: string
}

export function SplitReveal({
  children,
  as: Tag = 'span',
  type = 'chars',
  stagger = 0.05,
  duration = 1.1,
  ease = 'power4.out',
  className
}: SplitRevealProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const divRef = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const h2Ref = useRef<HTMLHeadingElement>(null)
  const h3Ref = useRef<HTMLHeadingElement>(null)
  const pRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const refMap = { span: spanRef, div: divRef, h1: h1Ref, h2: h2Ref, h3: h3Ref, p: pRef }
    const ref = refMap[Tag as keyof typeof refMap]
    if (!ref.current) return
    
    const split = new SplitType(ref.current, { types: type })
    const items = type === 'chars' ? split.chars : type === 'words' ? split.words : split.lines
    if (!items) return
    ref.current.style.overflow = 'hidden'
    gsap.from(items, {
      yPercent: 110,
      opacity: 0,
      stagger,
      duration,
      ease,
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true }
    })
    return () => split.revert()
  }, [Tag, type, stagger, duration, ease])

  if (Tag === 'span') return <span ref={spanRef} className={className}>{children}</span>
  if (Tag === 'div') return <div ref={divRef} className={className}>{children}</div>
  if (Tag === 'h1') return <h1 ref={h1Ref} className={className}>{children}</h1>
  if (Tag === 'h2') return <h2 ref={h2Ref} className={className}>{children}</h2>
  if (Tag === 'h3') return <h3 ref={h3Ref} className={className}>{children}</h3>
  return <p ref={pRef} className={className}>{children}</p>
}