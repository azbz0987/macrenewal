import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** gsap.matchMedia 조건. lg는 레이아웃 브레이크포인트와 동일 */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const MOTION_LG = `${MOTION_OK} and (min-width: 1024px)`
export const MOTION_POINTER = `${MOTION_LG} and (hover: hover) and (pointer: fine)`

export { gsap, ScrollTrigger, useGSAP }
