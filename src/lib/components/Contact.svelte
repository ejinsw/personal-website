<script lang="ts">
  import { content } from '$lib/content'
  import { scrollReveal } from '$lib/actions'

  let name = '', email = '', message = ''
  let sent = false
  let sending = false

  async function handleSubmit(e: Event) {
    e.preventDefault()
    sending = true
    // Replace with your preferred form handler (Formspree, Netlify Forms, etc.)
    await new Promise(r => setTimeout(r, 900))
    sent = true
    sending = false
  }

  const socials = [
    { label: 'GitHub',   href: content.social.github,   icon: 'GH' },
    { label: 'LinkedIn', href: content.social.linkedin,  icon: 'LI' },
  ]
</script>

<section id="contact">
  <div class="contact-inner">
    <div class="contact-left" use:scrollReveal>
      <p class="section-label">// contact</p>
      <h2 class="section-title">Let's Build<br />Something.</h2>
      <p class="contact-sub">
        Whether you have a project in mind, want to collaborate, or just want to say hi —
        my inbox is always open.
      </p>
      <a href="mailto:{content.about.email}" class="email-link">
        {content.about.email}
      </a>

      <div class="social-links">
        {#each socials as s}
          <a href={s.href} class="social-btn glass" target="_blank" rel="noopener">
            <span class="mono" style="font-size:0.7rem;color:var(--text-muted)">{s.icon}</span>
            <span>{s.label}</span>
          </a>
        {/each}
      </div>
    </div>

    <div class="contact-right" use:scrollReveal={{ delay: 150 }}>
      {#if sent}
        <div class="glass sent-msg">
          <p class="mono" style="color:var(--primary);font-size:1.2rem">Message received.</p>
          <p style="color:var(--text-muted);margin-top:0.5rem">I'll get back to you soon.</p>
        </div>
      {:else}
        <form class="contact-form glass" on:submit={handleSubmit}>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label mono" for="name">name</label>
              <input
                id="name"
                class="form-input"
                type="text"
                placeholder="Your Name"
                bind:value={name}
                required
              />
            </div>
            <div class="form-group">
              <label class="form-label mono" for="email">email</label>
              <input
                id="email"
                class="form-input"
                type="email"
                placeholder="you@example.com"
                bind:value={email}
                required
              />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label mono" for="message">message</label>
            <textarea
              id="message"
              class="form-input"
              rows="5"
              placeholder="Tell me about your project..."
              bind:value={message}
              required
            ></textarea>
          </div>
          <button type="submit" class="btn btn-primary" disabled={sending} style="align-self:flex-start">
            {sending ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      {/if}
    </div>
  </div>

  <footer>
    <p class="mono">
      <span style="color:var(--text-subtle)">// built with</span>
      <span style="color:var(--primary)"> Svelte</span> +
      <span style="color:var(--secondary)"> Three.js</span>
      <span style="color:var(--text-subtle)"> — {new Date().getFullYear()}</span>
    </p>
  </footer>
</section>

<style>
  section {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  section::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--glass-border), transparent);
  }

  .contact-inner {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 5rem;
    max-width: 1100px;
    align-items: start;
    padding-top: 1rem;
  }

  .contact-left {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .contact-sub {
    color: var(--text-muted);
    line-height: 1.75;
    font-size: 0.97rem;
    max-width: 40ch;
  }

  .email-link {
    font-family: var(--font-mono);
    font-size: 0.9rem;
    color: var(--primary);
    border-bottom: 1px solid rgba(0,212,255,0.3);
    padding-bottom: 2px;
    transition: border-color 0.2s;
    align-self: flex-start;
  }
  .email-link:hover { border-color: var(--primary); }

  .social-links {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
  }

  .social-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 1rem;
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
    color: var(--text-muted);
    transition: color 0.2s, border-color 0.2s;
  }
  .social-btn:hover { color: var(--primary); }

  /* ── Form ── */
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    padding: 2rem;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .form-group { display: flex; flex-direction: column; gap: 0.4rem; }

  .form-label {
    font-size: 0.72rem;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: lowercase;
  }

  .form-input {
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-sm);
    padding: 0.7rem 0.9rem;
    color: var(--text);
    font-family: var(--font-sans);
    font-size: 0.9rem;
    resize: none;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .form-input::placeholder { color: var(--text-subtle); }

  .form-input:focus {
    border-color: rgba(0,212,255,0.35);
    box-shadow: 0 0 0 3px rgba(0,212,255,0.08);
  }

  .sent-msg {
    padding: 3rem 2rem;
    text-align: center;
  }

  footer {
    text-align: center;
    padding-top: 3rem;
    font-size: 0.78rem;
  }

  @media (max-width: 860px) {
    .contact-inner { grid-template-columns: 1fr; gap: 2.5rem; }
    .form-row { grid-template-columns: 1fr; }
  }
</style>
