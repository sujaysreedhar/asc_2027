/**
 * Hero choreography and the bridge between the page and the live orbital view:
 * entrance timeline, reveal, launch (replayed on batch change), scroll ascent, pointer parallax, telemetry.
 */
import { gsap, ScrollTrigger, SplitText } from './setup.ts'
import type { Sky } from '../sky/scene.ts'
import { camp } from '../content/camp.config.ts'
import { telemetryText } from '../sky/telemetry.ts'

/** Headline + meta entrance. Returned as a timeline so the preloader can overlap it. */
export function heroIntro(): gsap.core.Timeline {
  const title = document.querySelector<HTMLElement>('[data-hero-title]')!
  const tl = gsap.timeline()
  const split = SplitText.create(title, { type: 'lines', mask: 'lines' })
  title.classList.add('is-split')
  tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.09, ease: 'expo.out' })
    .from('[data-hero-meta]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, '-=0.95')
    .from('[data-header]', { yPercent: -100, opacity: 0, duration: 0.9, ease: 'expo.out' }, '<0.1')
    .from('[data-hero-readout]', { opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
    // Restore the original text so the headline re-wraps naturally on resize/rotation.
    .call(() => split.revert())
  return tl
}

/**
 * 'ignite'    After the countdown: the ignition flash settles into dawn on the limb, the city lights
 *               come on, the grid scans out from the venue, then the batch's rocket climbs to orbit.
 * 'crossfade' The poster of the same view is already on screen (repeat visit, slow network):
 *               the live canvas simply fades in over it, complete, so nothing blinks.
 */
export function skyReveal(sky: Sky, mode: 'ignite' | 'crossfade'): gsap.core.Timeline {
  const u = sky.uniforms
  const tl = gsap.timeline()
  tl.call(() => sky.renderer.domElement.parentElement?.classList.add('is-live'))
  if (mode === 'ignite') {
    tl.fromTo(u.reveal, { value: 0 }, { value: 1, duration: 2.6, ease: 'expo.out' }, 0)
      .fromTo(u.draw, { value: 0 }, { value: 1.4, duration: 3.2, ease: 'power2.inOut' }, 0.5)
      .fromTo(u.ignite, { value: 1 }, { value: 0.22, duration: 2.4, ease: 'power2.out' }, 0)
      .add(launch(sky), 1.1)
  } else {
    tl.set(u.reveal, { value: 1 }, 0).set(u.draw, { value: 1.4 }, 0).set(u.ignite, { value: 0.22 }, 0)
      .set(u.launch, { value: 1 }, 0).set(u.orbit, { value: 1.4 }, 0)
  }
  return tl
}

/** The current batch's launch: the arc climbs from the venue, then its orbit draws on from insertion. */
function launch(sky: Sky): gsap.core.Timeline {
  const u = sky.uniforms
  return gsap
    .timeline()
    .fromTo(u.launch, { value: 0 }, { value: 1, duration: 2.8, ease: 'power1.in' })
    .fromTo(u.orbit, { value: 0 }, { value: 1.4, duration: 2.4, ease: 'power2.out' }, '-=0.1')
}

/** How high the view climbs by the end of the ascent (the bottom of #subjects), km. */
const TOP_ALTITUDE_KM = 12_000

export function bindSky(sky: Sky, lite: boolean) {
  const u = sky.uniforms
  const container = sky.renderer.domElement.parentElement!
  container.classList.add('is-fixed')
  sky.start()
  const telemetry = document.querySelector<HTMLElement>('[data-sky-telemetry]')
  sky.onTooSlow(() => {
    // The poster is the same view, so the hand-back is a quiet crossfade.
    container.classList.remove('is-live')
    gsap.delayedCall(1.3, () => {
      sky.dispose()
      container.classList.remove('is-fixed')
      if (telemetry) telemetry.textContent = telemetryText(camp.sky.viewAltitudeKm)
      ScrollTrigger.refresh()
    })
  })

  // Telemetry: altitude and orbital speed follow the climb.
  sky.onTelemetry((altKm) => telemetry && (telemetry.textContent = telemetryText(altKm)))

  // Batch toggle: the old mission fades, then the new batch's rocket launches.
  const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="batch"]'))
  let replay: gsap.core.Timeline | null = null
  inputs.forEach((input, i) =>
    input.addEventListener('change', () => {
      if (!input.checked) return
      replay?.progress(1)
      replay = gsap
        .timeline()
        .to(u.linesOpacity, { value: 0, duration: 0.4, ease: 'power2.in' })
        .call(() => sky.setBatch(i))
        .set(u.launch, { value: 0 })
        .set(u.orbit, { value: 0 })
        .set(u.linesOpacity, { value: 1 })
        .add(launch(sky))
    }),
  )

  // Ascent: the view climbs away from Earth through the stats and the four subjects.
  const alt0 = camp.sky.viewAltitudeKm
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    endTrigger: '#subjects',
    end: 'bottom bottom',
    scrub: 1,
    onUpdate: (self) => {
      sky.state.altitudeKm = alt0 + (TOP_ALTITUDE_KM - alt0) * Math.pow(self.progress, 1.4)
      sky.state.labelsOpacity = self.progress < 0.15 ? 1 : 0
    },
  })
  gsap.to('.hero__content, .hero__readout', {
    y: -60, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 30%', scrub: 1 },
  })
  // Stop rendering once opaque sections cover the view.
  ScrollTrigger.create({
    trigger: '#subjects',
    start: 'top bottom',
    end: 'bottom top',
    onLeave: () => (sky.setOnScreen(false), container.classList.add('is-covered')),
    onEnterBack: () => (sky.setOnScreen(true), container.classList.remove('is-covered')),
  })

  // Pointer parallax (desktop): a gentle look-around, ±1.5°.
  if (!lite && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const yawTo = gsap.quickTo(sky.state, 'pointerYaw', { duration: 1.2, ease: 'power3.out' })
    const pitchTo = gsap.quickTo(sky.state, 'pointerPitch', { duration: 1.2, ease: 'power3.out' })
    window.addEventListener('pointermove', (e) => {
      yawTo((e.clientX / innerWidth - 0.5) * 3)
      pitchTo((0.5 - e.clientY / innerHeight) * 2)
    })
  }
}
