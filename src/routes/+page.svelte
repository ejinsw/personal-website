<script lang="ts">
  import Hero from '$lib/components/Hero.svelte'
  import About from '$lib/components/About.svelte'
  import Experience from '$lib/components/Experience.svelte'
  import Projects from '$lib/components/Projects.svelte'
  import Contact from '$lib/components/Contact.svelte'
</script>

<main>
  <Hero />
  <About />
  <Experience />
  <Projects />
  <Contact />
</main>

<style>
  main {
    position: relative;
    z-index: 1;
  }
</style>
