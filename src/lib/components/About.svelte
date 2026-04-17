<script lang="ts">
  import { onMount } from 'svelte'
  import { content } from '$lib/content'
  import { scrollReveal } from '$lib/actions'

  let skillsVisible = false

  onMount(() => {
    const target = document.querySelector('.skill-bars')
    if (!target) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { skillsVisible = true; obs.disconnect() }
    }, { threshold: 0.2 })
    obs.observe(target)
    return () => obs.disconnect()
  })
</script>

<section id="about">
  <div class="about-inner">
    <!-- Left: text -->
    <div class="about-text">
      <p class="section-label" use:scrollReveal>// about me</p>
      <h2 class="section-title" use:scrollReveal={{ delay: 80 }}>
        Who I Am
      </h2>

      <div class="bio glass" use:scrollReveal={{ delay: 160 }}>
        {#each content.about.bio.split('\n') as line}
          <p>{line}</p>
        {/each}

        {#if content.about.availableForWork}
          <div class="available">
            <span class="dot"></span>
            Available for new opportunities
          </div>
        {/if}
      </div>

      <div class="facts" use:scrollReveal={{ delay: 240 }}>
        {#each content.about.facts as { label, value }}
          <div class="fact glass">
            <span class="fact-value">{value}</span>
            <span class="fact-label">{label}</span>
          </div>
        {/each}
      </div>
    </div>

    <!-- Right: skills -->
    <div class="about-skills">
      <p class="section-label" use:scrollReveal={{ delay: 80 }}>// skills</p>

      <div class="skill-bars" class:animate={skillsVisible} use:scrollReveal={{ delay: 160 }}>
        {#each content.skills as skill}
          <div class="skill-row">
            <div class="skill-meta">
              <span class="skill-name mono">{skill.name}</span>
              <span class="skill-pct mono">{skill.level}%</span>
            </div>
            <div class="skill-track">
              <div
                class="skill-fill"
                style="--w: {skill.level}%"
              ></div>
            </div>
          </div>
        {/each}
      </div>

      <div class="tools-wrap" use:scrollReveal={{ delay: 300 }}>
        <p class="section-label" style="margin-bottom:0.75rem">// tools & tech</p>
        <div class="tools">
          {#each content.tools as tool}
            <span class="tag">{tool}</span>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  section {
    position: relative;
  }

  section::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--glass-border), transparent);
  }

  .about-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    max-width: 1200px;
    width: 100%;
  }

  .bio {
    position: relative;
    padding: 1.8rem;
    margin-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .bio p {
    color: var(--text-muted);
    line-height: 1.75;
    font-size: 0.97rem;
  }

  .available {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.75rem;
    font-size: 0.82rem;
    color: #4ade80;
    font-family: var(--font-mono);
  }

  .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 8px #4ade80;
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%,100% { box-shadow: 0 0 6px #4ade80; }
    50% { box-shadow: 0 0 14px #4ade80; }
  }

  .facts {
    display: flex;
    gap: 1rem;
  }

  .fact {
    position: relative;
    flex: 1;
    padding: 1.1rem 1.2rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .fact-value {
    font-size: 1.6rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .fact-label {
    font-size: 0.72rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  /* ── Skill bars ── */
  .skill-bars {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    margin-bottom: 2.5rem;
  }

  .skill-row { display: flex; flex-direction: column; gap: 0.35rem; }

  .skill-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: var(--text-muted);
  }

  .skill-pct { color: var(--primary); }

  .skill-track {
    height: 3px;
    background: var(--bg-3);
    border-radius: 999px;
    overflow: visible;
    position: relative;
  }

  .skill-fill {
    height: 100%;
    width: 0;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--secondary), var(--primary));
    box-shadow: 0 0 8px rgba(0,212,255,0.45);
    transition: width 1.2s cubic-bezier(0.16,1,0.3,1) 0.2s;
  }

  :global(.skill-bars.animate) .skill-fill {
    width: var(--w);
  }

  .tools { display: flex; flex-wrap: wrap; gap: 0.5rem; }

  @media (max-width: 900px) {
    .about-inner { grid-template-columns: 1fr; gap: 3rem; }
    .facts { flex-wrap: wrap; }
  }
</style>
