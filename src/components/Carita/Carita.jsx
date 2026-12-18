import { useEffect, useRef } from 'react'
import './Carita.css'

/* =========================================================
   CONFIGURACIÓN DE LA CARITA
   Portada tal cual del boceto (index.html del historial de Git).
   ========================================================= */
const FACE = {
  pupilRange: { x: 3.6, y: 3.0 }, // cuánto se mueven las pupilas (unidades del SVG)
  trackingSpeed: 0.14, // 0–1: qué tan rápido las pupilas alcanzan al mouse
  tiltMax: 6, // grados máximos que inclina la cabeza
  blinkMin: 2600,
  blinkMax: 6200, // ms entre parpadeos
  blinkDuration: 160, // ms que dura un parpadeo
  doubleBlinkChance: 0.15, // probabilidad de parpadeo doble
  hoverDelay: 175, // ms con el mouse encima antes de sonreír grande
  clickWindow: 1600, // ms: clics dentro de esta ventana se acumulan
  annoyedAt: 4,
  angryAt: 7, // clics seguidos para molestarse / enojarse
  annoyedRecovery: 4000, // ms sin clics para calmarse
  sleepyAfter: 45000, // ms sin actividad → con sueño
  sleepingAfter: 54000, // ms sin actividad → dormida
  lines: {
    click: ['¡Hola! 👋', '¡Hey!', 'Me alegra que pases por aquí', '¿Qué tal?'],
    annoyed: ['Oye… ya, suficiente', '¿Me haces cosquillas?'],
    angry: ['¡YA BASTA!', '¡Dije que paren!'],
    wake: ['¡Ah! Me quedé dormida…', '¿Eh? ¿Quién está ahí?'],
    calm: ['Gracias por parar 🙂'],
  },
}

/* Expresiones: forma de la boca, qué tan abiertos están los ojos y color de la cara */
const EXPRESSIONS = {
  neutral: { mouth: 'M36 68 Q50 78 64 68', eye: 1, fill: '#FFD84D', solid: false },
  friendly: { mouth: 'M30 62 Q50 86 70 62', eye: 1, fill: '#FFD84D', solid: false },
  happy: { mouth: 'M28 60 Q50 90 72 60 Z', eye: 0.9, fill: '#FFD84D', solid: true },
  annoyed: { mouth: 'M38 72 L62 72', eye: 0.55, fill: '#FFCB47', solid: false },
  angry: { mouth: 'M34 76 Q50 62 66 76', eye: 0.8, fill: '#FF8A65', solid: false },
  sleepy: { mouth: 'M42 71 Q50 75 58 71', eye: 0.4, fill: '#FFD84D', solid: false },
  sleeping: { mouth: 'M44 70 Q50 80 56 70 Q50 72 44 70 Z', eye: 0.06, fill: '#FFE27A', solid: true },
}

const EVENTOS_ACTIVIDAD = ['keydown', 'scroll', 'touchstart', 'pointerdown']

export default function Carita() {
  const avatarRef = useRef(null)

  useEffect(() => {
    const avatar = avatarRef.current
    if (!avatar) return

    const q = (rol) => avatar.querySelector(`[data-rol="${rol}"]`)
    const head = q('head')
    const mouth = q('mouth')
    const faceFill = q('faceFill')
    const browL = q('browL')
    const browR = q('browR')
    const bubble = q('bubble')
    const eyes = [q('eyeL'), q('eyeR')]
    const pupils = [...avatar.querySelectorAll('[data-pupil]')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    let vivo = true
    let rafId = 0
    let emotion = 'neutral'
    let hovering = false
    let clicks = 0
    let lastClick = 0
    let target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let tiltT = 0
    let tilt = 0
    let blink = 0
    let lastActivity = performance.now()
    let asleep = false
    let sleepy = false
    let calmTimer = null
    let bubbleTimer = null
    let hoverTimer = null

    // Temporizadores: se registran para poder cancelarlos al desmontar
    const timers = new Set()
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
      return id
    }
    const cancel = (id) => {
      if (id === null) return
      clearTimeout(id)
      timers.delete(id)
    }

    const pick = (a) => a[Math.floor(Math.random() * a.length)]

    function setEmotion(name) {
      if (name === emotion) return
      emotion = name
      const e = EXPRESSIONS[name]
      mouth.setAttribute('d', e.mouth)
      mouth.classList.toggle('filled', e.solid)
      faceFill.setAttribute('fill', e.fill)
      // cejas según emoción
      if (name === 'angry') {
        browL.setAttribute('y1', 26)
        browL.setAttribute('y2', 33)
        browR.setAttribute('y1', 26)
        browR.setAttribute('y2', 33)
      } else {
        browL.setAttribute('y1', 28)
        browL.setAttribute('y2', 30)
        browR.setAttribute('y1', 28)
        browR.setAttribute('y2', 30)
      }
      avatar.classList.remove('happy', 'annoyed', 'angry', 'sleepy', 'sleeping')
      if (name !== 'neutral' && name !== 'friendly') avatar.classList.add(name)
    }

    function say(text, ms = 2200) {
      bubble.textContent = text
      bubble.classList.add('show')
      cancel(bubbleTimer)
      bubbleTimer = later(() => bubble.classList.remove('show'), ms)
    }

    /* ---- elegir la emoción según el estado actual ---- */
    function refresh() {
      if (asleep) return setEmotion('sleeping')
      if (sleepy) return setEmotion('sleepy')
      if (clicks >= FACE.angryAt) return setEmotion('angry')
      if (clicks >= FACE.annoyedAt) return setEmotion('annoyed')
      if (performance.now() - lastClick < 700 && clicks > 0) return setEmotion('happy')
      if (hovering) return setEmotion('friendly')
      setEmotion('neutral')
    }

    /* ---- actividad: despierta a la carita ---- */
    function activity() {
      lastActivity = performance.now()
      if (asleep || sleepy) {
        const wasAsleep = asleep
        asleep = sleepy = false
        if (wasAsleep) say(pick(FACE.lines.wake))
        refresh()
      }
    }

    /* ---- 1) ojos siguen al mouse + cabeza se inclina ---- */
    function onMouseMove(e) {
      activity()
      if (reduced || asleep || sleepy) return
      const r = avatar.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const scale = 0.42 * Math.max(innerWidth, innerHeight)
      const nx = Math.max(-1, Math.min(1, dx / scale))
      const ny = Math.max(-1, Math.min(1, dy / scale))
      target = { x: nx * FACE.pupilRange.x * 2.2, y: ny * FACE.pupilRange.y * 2.2 }
      tiltT = nx * FACE.tiltMax
    }
    function onMouseLeave() {
      target = { x: 0, y: 0 }
      tiltT = 0
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    EVENTOS_ACTIVIDAD.forEach((ev) => window.addEventListener(ev, activity, { passive: true }))

    /* ---- 2) bucle de animación ---- */
    const lerp = (a, b, t) => a + (b - a) * t
    function frame(now) {
      if (!vivo) return
      if (asleep || sleepy) {
        target = { x: 0, y: 0 }
        tiltT = 0
      }
      cur.x = lerp(cur.x, target.x, FACE.trackingSpeed)
      cur.y = lerp(cur.y, target.y, FACE.trackingSpeed)
      tilt = lerp(tilt, tiltT, FACE.trackingSpeed * 0.7)
      const mx = Math.max(-FACE.pupilRange.x, Math.min(FACE.pupilRange.x, cur.x))
      const my = Math.max(-FACE.pupilRange.y, Math.min(FACE.pupilRange.y, cur.y))
      pupils.forEach((p) =>
        p.setAttribute('transform', `translate(${mx.toFixed(2)} ${my.toFixed(2)})`)
      )
      head.style.transform = `rotate(${tilt.toFixed(2)}deg)`

      // apertura de ojos = expresión base × parpadeo
      const open = EXPRESSIONS[emotion].eye * (1 - blink)
      eyes.forEach((g) => {
        const cx = +g.dataset.cx
        const cy = +g.dataset.cy
        g.setAttribute(
          'transform',
          `translate(${cx} ${cy}) scale(1 ${Math.max(open, 0.06).toFixed(3)}) translate(${-cx} ${-cy})`
        )
      })

      // estados por inactividad
      const idle = now - lastActivity
      if (!asleep && idle > FACE.sleepingAfter) {
        asleep = true
        sleepy = false
        refresh()
      } else if (!sleepy && !asleep && idle > FACE.sleepyAfter) {
        sleepy = true
        refresh()
      }

      rafId = requestAnimationFrame(frame)
    }
    rafId = requestAnimationFrame(frame)

    /* ---- 3) parpadeo aleatorio (a veces doble) ---- */
    function doBlink() {
      const t0 = performance.now()
      ;(function step(t) {
        if (!vivo) return
        const k = Math.min(1, (t - t0) / FACE.blinkDuration)
        blink = Math.sin(k * Math.PI)
        if (k < 1) requestAnimationFrame(step)
        else blink = 0
      })(t0)
    }
    function scheduleBlink() {
      const wait = FACE.blinkMin + Math.random() * (FACE.blinkMax - FACE.blinkMin)
      later(() => {
        if (!document.hidden && !asleep && !reduced) {
          doBlink()
          if (Math.random() < FACE.doubleBlinkChance) later(doBlink, FACE.blinkDuration + 120)
        }
        scheduleBlink()
      }, wait * (sleepy ? 1.7 : 1))
    }
    scheduleBlink()

    /* ---- 4) hover → sonríe más ---- */
    function onPointerEnter() {
      hoverTimer = later(() => {
        hovering = true
        refresh()
      }, FACE.hoverDelay)
    }
    function onPointerLeave() {
      cancel(hoverTimer)
      hovering = false
      refresh()
    }
    avatar.addEventListener('pointerenter', onPointerEnter)
    avatar.addEventListener('pointerleave', onPointerLeave)

    /* ---- 5) clic → feliz; muchos clics → molesta → enojada ---- */
    function onClick() {
      activity()
      const now = performance.now()
      clicks = now - lastClick > FACE.clickWindow && clicks < FACE.annoyedAt ? 1 : clicks + 1
      lastClick = now
      if (!reduced) doBlink()
      refresh()
      if (clicks >= FACE.angryAt) say(pick(FACE.lines.angry), 1800)
      else if (clicks >= FACE.annoyedAt) say(pick(FACE.lines.annoyed), 1800)
      else say(pick(FACE.lines.click), 1800)
      later(refresh, 720) // vuelve de "feliz" a normal
      cancel(calmTimer)
      calmTimer = later(() => {
        // se calma sola
        const wasUpset = clicks >= FACE.annoyedAt
        clicks = 0
        refresh()
        if (wasUpset) say(pick(FACE.lines.calm), 1800)
      }, FACE.annoyedRecovery)
    }
    function onKeyDown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onClick()
      }
    }
    avatar.addEventListener('click', onClick)
    avatar.addEventListener('keydown', onKeyDown)

    refresh()
    setEmotion('neutral')

    return () => {
      vivo = false
      cancelAnimationFrame(rafId)
      timers.forEach(clearTimeout)
      timers.clear()
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      EVENTOS_ACTIVIDAD.forEach((ev) => window.removeEventListener(ev, activity))
      avatar.removeEventListener('pointerenter', onPointerEnter)
      avatar.removeEventListener('pointerleave', onPointerLeave)
      avatar.removeEventListener('click', onClick)
      avatar.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div
      className="avatar"
      ref={avatarRef}
      role="button"
      tabIndex={0}
      aria-label="Carita: presiona para interactuar"
    >
      <div className="avatar-frame">
        <svg className="face" viewBox="0 0 100 100" aria-hidden="true">
          <g data-rol="head" className="head">
            <circle data-rol="faceFill" cx="50" cy="52" r="46" fill="#FFD84D" />
            <ellipse className="blush" cx="24" cy="62" rx="7" ry="4.5" />
            <ellipse className="blush" cx="76" cy="62" rx="7" ry="4.5" />
            {/* ojos */}
            <g className="eyes">
              <g data-rol="eyeL" data-cx="36" data-cy="43">
                <ellipse className="sclera" cx="36" cy="43" rx="9" ry="11" />
                <circle className="pupil" data-pupil="" cx="36" cy="43" r="4.6" />
              </g>
              <g data-rol="eyeR" data-cx="64" data-cy="43">
                <ellipse className="sclera" cx="64" cy="43" rx="9" ry="11" />
                <circle className="pupil" data-pupil="" cx="64" cy="43" r="4.6" />
              </g>
            </g>
            {/* cejas (solo molesto / enojado) */}
            <line data-rol="browL" className="brow" x1="26" y1="28" x2="44" y2="30" />
            <line data-rol="browR" className="brow" x1="74" y1="28" x2="56" y2="30" />
            {/* boca */}
            <path data-rol="mouth" className="mouth" d="M36 68 Q50 78 64 68" />
          </g>
        </svg>
      </div>
      <div className="zzz" aria-hidden="true">
        <i>z</i>
        <i>z</i>
        <i>Z</i>
      </div>
      <div className="bubble" data-rol="bubble" role="status" aria-live="polite" />
    </div>
  )
}
