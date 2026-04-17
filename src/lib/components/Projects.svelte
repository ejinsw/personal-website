<script lang="ts">
  import { content, type Project } from '$lib/content'
  import { scrollReveal, tilt } from '$lib/actions'

  const featured = content.projects.filter(p => p.featured)
  const others   = content.projects.filter(p => !p.featured)

  // SVG icons as strings
  const githubIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85.004 1.71.115 2.51.337 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z"/>
  </svg>`

  const externalIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>`
</script>

<section id="projects">
  <div class="projects-inner">
    <p class="section-label" use:scrollReveal>// projects</p>
    <h2 class="section-title" use:scrollReveal={{ delay: 80 }}>Things I've Built</h2>

    <!-- Featured grid -->
    <div class="featured-grid">
      {#each featured as project, i}
        <div
          class="project-card glass"
          use:scrollReveal={{ delay: i * 100 }}
          use:tilt
        >
          <div class="card-top">
            <div class="card-number mono">{String(i + 1).padStart(2, '0')}</div>
            <div class="card-links">
              {#if project.github}
                <a href={project.github} class="icon-link" title="GitHub" target="_blank" rel="noopener">
                  {@html githubIcon}
                </a>
              {/if}
              {#if project.live}
                <a href={project.live} class="icon-link live" title="Live" target="_blank" rel="noopener">
                  {@html externalIcon}
                </a>
              {/if}
            </div>
          </div>

          <h3 class="card-title">{project.title}</h3>
          <p class="card-desc">{project.description}</p>

          <div class="card-tech">
            {#each project.tech as t}
              <span class="tag">{t}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>

    <!-- Other projects -->
    {#if others.length > 0}
      <p class="section-label" style="margin-top:3rem;margin-bottom:1.25rem" use:scrollReveal>
        // other work
      </p>
      <div class="others-grid">
        {#each others as project, i}
          <div
            class="other-card glass"
            use:scrollReveal={{ delay: i * 90 }}
            use:tilt
          >
            <div class="card-top">
              <h4 class="card-title-sm">{project.title}</h4>
              <div class="card-links">
                {#if project.github}
                  <a href={project.github} class="icon-link" target="_blank" rel="noopener">{@html githubIcon}</a>
                {/if}
                {#if project.live}
                  <a href={project.live} class="icon-link live" target="_blank" rel="noopener">{@html externalIcon}</a>
                {/if}
              </div>
            </div>
            <p class="card-desc-sm">{project.description}</p>
            <div class="card-tech">
              {#each project.tech.slice(0, 3) as t}
                <span class="tag">{t}</span>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    {/if}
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

  .projects-inner { width: 100%; max-width: 1200px; }

  .featured-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1.25rem;
  }

  .project-card {
    position: relative;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    border-radius: var(--radius);
    overflow: hidden;
  }

  /* Gradient top-border — only on hover, clipped to rounded corners by overflow:hidden */
  .project-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--secondary), var(--primary), var(--accent));
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .project-card:hover::after { opacity: 1; }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .card-number {
    font-size: 0.72rem;
    color: var(--text-subtle);
    letter-spacing: 0.08em;
  }

  .card-links {
    display: flex;
    gap: 0.75rem;
  }

  .icon-link {
    color: var(--text-muted);
    display: flex;
    transition: color 0.2s;
  }
  .icon-link:hover { color: var(--primary); }
  .icon-link.live:hover { color: var(--accent); }

  .card-title {
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.01em;
  }

  .card-desc {
    font-size: 0.87rem;
    color: var(--text-muted);
    line-height: 1.65;
    flex: 1;
  }

  .card-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: auto;
  }

  /* Other projects */
  .others-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
  }

  .other-card {
    position: relative;
    padding: 1.4rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    border-radius: var(--radius);
    overflow: hidden;
  }

  .card-title-sm {
    font-size: 0.97rem;
    font-weight: 600;
    color: var(--text);
  }

  .card-desc-sm {
    font-size: 0.82rem;
    color: var(--text-muted);
    line-height: 1.6;
    flex: 1;
  }

  @media (max-width: 680px) {
    .featured-grid { grid-template-columns: 1fr; }
  }
</style>
