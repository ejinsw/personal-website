<script lang="ts">
  import { onMount } from 'svelte'

  let x = -100, y = -100
  let dx = -100, dy = -100
  let isHovering = false
  let isClicking = false
  let raf: number

  onMount(() => {
    const onMove = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
    const onDown = () => { isClicking = true }
    const onUp = () => { isClicking = false }
    const checkHover = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      isHovering = !!(t.closest('a, button, [role="button"], input, textarea'))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousemove', checkHover)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const loop = () => {
      dx = lerp(dx, x, 0.14)
      dy = lerp(dy, y, 0.14)
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', checkHover)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  })
</script>

<!-- Dot (snappy) -->
<div
  class="cursor-dot"
  class:hovering={isHovering}
  class:clicking={isClicking}
  style="transform: translate({x - 4}px, {y - 4}px)"
></div>

<!-- Ring (lagging) -->
<div
  class="cursor-ring"
  class:hovering={isHovering}
  class:clicking={isClicking}
  style="transform: translate({dx - 18}px, {dy - 18}px)"
></div>

<style>
  .cursor-dot,
  .cursor-ring {
    position: fixed;
    top: 0; left: 0;
    pointer-events: none;
    z-index: 9999;
    border-radius: 50%;
    will-change: transform;
    transition: width 0.2s, height 0.2s, opacity 0.2s, background 0.2s, border-color 0.2s;
  }

  .cursor-dot {
    width: 8px; height: 8px;
    background: var(--primary);
    box-shadow: 0 0 10px rgba(0,212,255,0.8);
  }

  .cursor-ring {
    width: 36px; height: 36px;
    border: 1.5px solid rgba(0,212,255,0.5);
    background: transparent;
  }

  .cursor-dot.hovering {
    width: 12px; height: 12px;
    background: var(--accent);
    box-shadow: 0 0 14px rgba(240,171,252,0.9);
  }

  .cursor-ring.hovering {
    width: 48px; height: 48px;
    border-color: rgba(240,171,252,0.6);
    transform-origin: center;
  }

  .cursor-dot.clicking { transform: scale(0.7) !important; }
  .cursor-ring.clicking { width: 28px; height: 28px; opacity: 0.6; }

  @media (max-width: 768px) {
    .cursor-dot, .cursor-ring { display: none; }
  }
</style>
