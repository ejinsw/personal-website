export function scrollReveal(node: HTMLElement, options?: { threshold?: number; delay?: number }) {
  const threshold = options?.threshold ?? 0.12
  const delay = options?.delay ?? 0

  node.style.opacity = '0'
  node.style.transform = 'translateY(28px)'
  node.style.transition = `opacity 0.65s ${delay}ms ease, transform 0.65s ${delay}ms ease`

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.style.opacity = '1'
          node.style.transform = 'translateY(0)'
          observer.unobserve(node)
        }
      })
    },
    { threshold }
  )

  observer.observe(node)

  return {
    destroy() {
      observer.disconnect()
    },
  }
}

export function tilt(node: HTMLElement) {
  const handleMove = (e: MouseEvent) => {
    const rect = node.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    node.style.transform = `perspective(600px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) scale(1.02)`
  }
  const reset = () => {
    node.style.transform = 'perspective(600px) rotateY(0) rotateX(0) scale(1)'
  }

  node.style.transition = 'transform 0.1s ease-out'
  node.addEventListener('mousemove', handleMove)
  node.addEventListener('mouseleave', reset)

  return {
    destroy() {
      node.removeEventListener('mousemove', handleMove)
      node.removeEventListener('mouseleave', reset)
    },
  }
}
