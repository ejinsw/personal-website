<script lang="ts">
  import { content } from '$lib/content'
  import { scrollReveal } from '$lib/actions'
</script>

<section id="experience">
  <div class="exp-inner">
    <p class="section-label" use:scrollReveal>// experience</p>
    <h2 class="section-title" use:scrollReveal={{ delay: 80 }}>Where I've Worked</h2>

    <div class="timeline">
      {#each content.experience as job, i}
        <div class="timeline-item" use:scrollReveal={{ delay: i * 120 }}>
          <!-- Connector -->
          <div class="connector">
            <div class="dot" class:dot-amazon={job.incoming}></div>
            {#if i < content.experience.length - 1}
              <div class="line"></div>
            {/if}
          </div>

          <!-- Card -->
          <div class="job-card glass" class:incoming={job.incoming}>
            {#if job.incoming}
              <div class="incoming-banner">
                <span class="pulse-ring"></span>
                <span class="mono">incoming</span>
              </div>
            {/if}

            <div class="job-header">
              <div>
                <h3 class="job-role" class:amazon-role={job.incoming}>{job.role}</h3>
                <p class="job-company">
                  <span class:amazon-name={job.incoming}>{job.company}</span>
                  <span class="job-location">· {job.location}</span>
                </p>
              </div>
              <span class="job-period mono">{job.period}</span>
            </div>

            {#if !job.incoming}
              <ul class="job-bullets">
                {#each job.bullets as bullet}
                  <li>{bullet}</li>
                {/each}
              </ul>

              {#if job.tech.length > 0}
                <div class="job-tech">
                  {#each job.tech as t}
                    <span class="tag">{t}</span>
                  {/each}
                </div>
              {/if}
            {/if}
          </div>
        </div>
      {/each}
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

  .exp-inner {
    width: 100%;
    max-width: 900px;
  }

  .timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .timeline-item {
    display: grid;
    grid-template-columns: 24px 1fr;
    gap: 1.5rem;
    align-items: start;
  }

  /* ── Connector ── */
  .connector {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 1.6rem;
  }

  .dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 10px rgba(0,212,255,0.7);
    flex-shrink: 0;
    z-index: 1;
  }

  .dot-amazon {
    background: #ff9900;
    box-shadow: 0 0 12px rgba(255,153,0,0.8);
    animation: pulse-amazon 2s ease-in-out infinite;
  }

  @keyframes pulse-amazon {
    0%, 100% { box-shadow: 0 0 8px rgba(255,153,0,0.6); }
    50%       { box-shadow: 0 0 20px rgba(255,153,0,1); }
  }

  .line {
    width: 1px;
    flex: 1;
    min-height: 2rem;
    background: linear-gradient(to bottom, var(--primary), transparent);
    margin-top: 4px;
  }

  /* ── Card ── */
  .job-card {
    position: relative;
    padding: 1.6rem 2rem;
    margin-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  /* Amazon incoming card — amber accent border */
  .job-card.incoming {
    border-color: rgba(255, 153, 0, 0.25);
    background: rgba(255, 153, 0, 0.03);
    box-shadow:
      0 4px 6px rgba(0,0,0,.14),
      0 16px 40px rgba(0,0,0,.28),
      0 0 0 1px rgba(255,153,0,0.12),
      inset 0 1px 0 rgba(255,153,0,0.08);
  }

  .job-card.incoming::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    border-radius: var(--radius) var(--radius) 0 0;
    background: linear-gradient(90deg, #ff9900, #ffb833, #ff9900);
    background-size: 200% 100%;
    animation: shimmer 3s linear infinite;
  }

  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Incoming badge ── */
  .incoming-banner {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #ff9900;
    margin-bottom: -0.25rem;
  }

  .pulse-ring {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: #ff9900;
    position: relative;
    flex-shrink: 0;
  }

  .pulse-ring::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 1.5px solid #ff9900;
    animation: ring-expand 1.8s ease-out infinite;
  }

  @keyframes ring-expand {
    0%   { transform: scale(0.6); opacity: 0.9; }
    100% { transform: scale(2);   opacity: 0; }
  }

  .job-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .job-role {
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.01em;
  }

  .amazon-role { color: #ffb833; }

  .job-company {
    font-size: 0.88rem;
    color: var(--primary);
    margin-top: 0.2rem;
  }

  .amazon-name { color: #ff9900; font-weight: 600; }

  .job-location { color: var(--text-muted); }

  .job-period {
    font-size: 0.75rem;
    color: var(--text-muted);
    white-space: nowrap;
    padding: 0.3rem 0.7rem;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--glass-border);
    border-radius: 999px;
  }

  .job-bullets {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .job-bullets li {
    font-size: 0.88rem;
    color: var(--text-muted);
    line-height: 1.65;
    padding-left: 1.2rem;
    position: relative;
  }

  .job-bullets li::before {
    content: '›';
    position: absolute;
    left: 0;
    color: var(--primary);
    font-weight: 600;
  }

  .job-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  @media (max-width: 600px) {
    .timeline-item { grid-template-columns: 16px 1fr; gap: 1rem; }
    .job-card { padding: 1.2rem 1.4rem; }
    .job-period { display: none; }
  }
</style>
