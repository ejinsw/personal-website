<script lang="ts">
  import { onMount } from 'svelte'
  import { content } from '$lib/content'

  let scrolled = false
  let activeSection = 'hero'
  let menuOpen = false

  const links = [
    { href: '#about',    label: 'About'    },
    { href: '#projects', label: 'Projects' },
    { href: '#contact',  label: 'Contact'  },
  ]

  onMount(() => {
    const onScroll = () => { scrolled = window.scrollY > 40 }
    window.addEventListener('scroll', onScroll)

    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) activeSection = e.target.id
        })
      },
      { threshold: 0.45 }
    )
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  })
</script>

<nav class:scrolled>
  <a href="#hero" class="logo">{content.initials}</a>

  <ul class="nav-links" class:open={menuOpen}>
    {#each links as { href, label }}
      <li>
        <a
          {href}
          class:active={activeSection === href.slice(1)}
          on:click={() => { menuOpen = false }}
        >{label}</a>
      </li>
    {/each}
    <li>
      <a href={content.social.resume} class="btn btn-primary" style="padding:0.45rem 1rem;font-size:0.82rem">
        Resume ↗
      </a>
    </li>
  </ul>

  <button class="hamburger" on:click={() => (menuOpen = !menuOpen)} aria-label="Menu">
    <span class:open={menuOpen}></span>
    <span class:open={menuOpen}></span>
  </button>
</nav>

<style>
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.1rem clamp(1.5rem, 6vw, 7rem);
    transition: background 0.3s ease, backdrop-filter 0.3s ease, border-bottom 0.3s ease;
  }

  nav.scrolled {
    background: rgba(6, 9, 20, 0.7);
    backdrop-filter: blur(20px) saturate(150%);
    -webkit-backdrop-filter: blur(20px) saturate(150%);
    border-bottom: 1px solid var(--glass-border);
  }

  .logo {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--primary);
    letter-spacing: 0.05em;
    text-shadow: 0 0 16px rgba(0,212,255,0.6);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2rem;
    list-style: none;
  }

  .nav-links a {
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--text-muted);
    transition: color 0.2s;
    position: relative;
  }
  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -3px; left: 0;
    width: 0; height: 1px;
    background: var(--primary);
    transition: width 0.25s ease;
  }
  .nav-links a:hover, .nav-links a.active {
    color: var(--text);
  }
  .nav-links a.active::after,
  .nav-links a:hover::after {
    width: 100%;
  }

  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    padding: 4px;
  }
  .hamburger span {
    display: block;
    width: 22px; height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: transform 0.25s ease, opacity 0.25s ease;
  }
  .hamburger span.open:first-child { transform: translateY(7px) rotate(45deg); }
  .hamburger span.open:last-child  { transform: translateY(-7px) rotate(-45deg); }

  @media (max-width: 680px) {
    .hamburger { display: flex; }
    .nav-links {
      position: fixed;
      top: 0; right: -100%;
      bottom: 0;
      width: 70%;
      max-width: 280px;
      background: rgba(6,9,20,0.95);
      backdrop-filter: blur(24px);
      flex-direction: column;
      justify-content: center;
      gap: 2.5rem;
      padding: 2rem;
      border-left: 1px solid var(--glass-border);
      transition: right 0.3s ease;
    }
    .nav-links.open { right: 0; }
    .nav-links a { font-size: 1.1rem; }
  }
</style>
