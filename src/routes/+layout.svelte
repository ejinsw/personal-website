<script lang="ts">
  import '../app.css'
  import Nav from '$lib/components/Nav.svelte'
  import Cursor from '$lib/components/Cursor.svelte'
</script>

<Cursor />
<div class="grid-bg"></div>
<Nav />
<slot />
