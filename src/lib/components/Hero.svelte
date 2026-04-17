<script lang="ts">
  import { onMount } from 'svelte'
  import { content } from '$lib/content'

  let canvas: HTMLCanvasElement
  let lineIndex = 0
  let displayedLine = ''
  let isDeleting = false
  let typingTimer: ReturnType<typeof setTimeout>

  // ── Typing animation ─────────────────────────────────────
  function typeStep() {
    const full = content.terminalLines[lineIndex]
    if (!isDeleting) {
      displayedLine = full.slice(0, displayedLine.length + 1)
      if (displayedLine === full) {
        typingTimer = setTimeout(() => { isDeleting = true; typeStep() }, 2200)
        return
      }
    } else {
      displayedLine = displayedLine.slice(0, -1)
      if (displayedLine === '') {
        isDeleting = false
        lineIndex = (lineIndex + 1) % content.terminalLines.length
      }
    }
    typingTimer = setTimeout(typeStep, isDeleting ? 28 : 52)
  }

  // ── Three.js scene ────────────────────────────────────────
  onMount(() => {
    typeStep()

    let THREE: typeof import('three')
    let scene: import('three').Scene
    let camera: import('three').PerspectiveCamera
    let renderer: import('three').WebGLRenderer
    let clock: import('three').Clock
    let crystalGroup: import('three').Group
    let astronaut: import('three').Group | null = null
    let particles: import('three').Points
    let animId: number
    let mouse = { x: 0, y: 0 }
    let targetRot = { x: 0, y: 0 }

    const CRYSTAL_VERT = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vViewPos;

      void main() {
        float pulse = sin(uTime * 1.4) * 0.018 + 1.0;
        vec3 pulsedPos = position * pulse;

        vNormal = normalize(normalMatrix * normal);
        vec4 worldPos = modelMatrix * vec4(pulsedPos, 1.0);
        vWorldPos = worldPos.xyz;
        vec4 mvPos = viewMatrix * worldPos;
        vViewPos = -mvPos.xyz;

        gl_Position = projectionMatrix * mvPos;
      }
    `

    const CRYSTAL_FRAG = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPos;

      vec3 hsl2rgb(vec3 c) {
        vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);
        return c.z + c.y*(rgb-0.5)*(1.0-abs(2.0*c.z-1.0));
      }

      void main() {
        vec3 normal  = normalize(vNormal);
        vec3 viewDir = normalize(vViewPos);

        float fresnel = pow(1.0 - max(0.0, dot(normal, viewDir)), 2.5);

        float hue = dot(normal, vec3(0.6,0.3,0.5))*0.5 + 0.5;
        hue = fract(hue + uTime * 0.055);
        vec3 iri = hsl2rgb(vec3(hue, 0.75, 0.68));

        vec3 cyan   = vec3(0.0, 0.83, 1.0);
        vec3 violet = vec3(0.48, 0.23, 0.93);
        vec3 inner  = mix(violet, iri, 0.5);

        vec3 color = mix(inner, cyan, fresnel * 0.65);
        color += cyan * fresnel * fresnel * 0.4; // hot rim

        float alpha = mix(0.12, 0.88, fresnel);
        gl_FragColor = vec4(color, alpha);
      }
    `

    const PARTICLE_VERT = `
      uniform float uTime;
      attribute float aSize;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        pos.y += sin(uTime * 0.35 + pos.x * 1.8) * 0.12;
        pos.x += cos(uTime * 0.22 + pos.z * 1.5) * 0.07;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = aSize * (220.0 / -mvPos.z);
        vAlpha = smoothstep(-12.0, 0.0, -mvPos.z);
      }
    `

    const PARTICLE_FRAG = `
      varying float vAlpha;
      uniform vec3 uColor;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float strength = 1.0 - smoothstep(0.0, 0.5, d);
        gl_FragColor = vec4(uColor, strength * vAlpha * 0.55);
      }
    `

    async function init() {
      THREE = await import('three')
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')

      const W = canvas.clientWidth, H = canvas.clientHeight

      // Scene
      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 60)
      camera.position.set(0, 0, 7)
      clock = new THREE.Clock()

      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      renderer.setSize(W, H, false)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.6

      // Lights
      scene.add(new THREE.AmbientLight(0x111133, 0.6))
      const cyanLight = new THREE.PointLight(0x00d4ff, 4.5, 12)
      cyanLight.position.set(4, 3, 3)
      scene.add(cyanLight)
      const violetLight = new THREE.PointLight(0x7c3aed, 4, 10)
      violetLight.position.set(-4, -3, 2)
      scene.add(violetLight)
      const fillLight = new THREE.PointLight(0xffffff, 0.4, 20)
      fillLight.position.set(0, 6, 0)
      scene.add(fillLight)

      // ── Crystal group ──
      crystalGroup = new THREE.Group()

      // Main icosahedron with holographic shader
      const icoGeo = new THREE.IcosahedronGeometry(1.55, 0)
      const icoMat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: CRYSTAL_VERT,
        fragmentShader: CRYSTAL_FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      crystalGroup.add(new THREE.Mesh(icoGeo, icoMat))

      // Wireframe overlay
      const wireGeo = new THREE.IcosahedronGeometry(1.58, 0)
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.18,
      })
      crystalGroup.add(new THREE.Mesh(wireGeo, wireMat))

      // Inner solid (dark core)
      const coreGeo = new THREE.IcosahedronGeometry(0.9, 0)
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x0a0520, metalness: 0.8, roughness: 0.1, transparent: true, opacity: 0.85,
      })
      crystalGroup.add(new THREE.Mesh(coreGeo, coreMat))

      // Orbiting fragments
      const orbitData = [
        { r: 2.8, speed: 0.38, y: 0.7,  size: 0.22, color: 0x00d4ff },
        { r: 3.2, speed: 0.26, y: -0.4, size: 0.16, color: 0x7c3aed },
        { r: 2.5, speed: 0.52, y: 0.2,  size: 0.13, color: 0xf0abfc },
        { r: 3.6, speed: 0.20, y: 0.9,  size: 0.19, color: 0x00d4ff },
        { r: 2.9, speed: 0.44, y: -0.8, size: 0.12, color: 0x7c3aed },
      ]
      orbitData.forEach(({ r, speed, y, size, color }, i) => {
        const geo = new THREE.OctahedronGeometry(size, 0)
        const mat = new THREE.MeshStandardMaterial({
          color, emissive: color, emissiveIntensity: 0.4,
          metalness: 0.9, roughness: 0.05,
        })
        const mesh = new THREE.Mesh(geo, mat)
        const angle = (i / orbitData.length) * Math.PI * 2
        mesh.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r * 0.6)
        mesh.userData = { angle, r, speed, y }
        crystalGroup.add(mesh)
      })

      scene.add(crystalGroup)

      // ── Grid floor ──
      const grid = new THREE.GridHelper(28, 28, 0x001a3d, 0x000d1f)
      ;(grid.material as THREE.Material & { transparent: boolean; opacity: number }).transparent = true
      ;(grid.material as THREE.Material & { opacity: number }).opacity = 0.5
      grid.position.y = -3.2
      scene.add(grid)

      // ── Particles ──
      const count = 1800
      const positions = new Float32Array(count * 3)
      const sizes = new Float32Array(count)
      for (let i = 0; i < count; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 22
        positions[i * 3 + 1] = (Math.random() - 0.5) * 22
        positions[i * 3 + 2] = (Math.random() - 0.5) * 22
        sizes[i] = Math.random() * 1.8 + 0.4
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))

      // Cyan particles
      const pMatC = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0x00d4ff) } },
        vertexShader: PARTICLE_VERT, fragmentShader: PARTICLE_FRAG,
        transparent: true, depthWrite: false,
      })
      particles = new THREE.Points(pGeo, pMatC)
      scene.add(particles)

      // Violet particles (smaller set)
      const vCount = 400
      const vPos = new Float32Array(vCount * 3)
      const vSz  = new Float32Array(vCount)
      for (let i = 0; i < vCount; i++) {
        vPos[i * 3]     = (Math.random() - 0.5) * 18
        vPos[i * 3 + 1] = (Math.random() - 0.5) * 18
        vPos[i * 3 + 2] = (Math.random() - 0.5) * 18
        vSz[i] = Math.random() * 1.2 + 0.3
      }
      const vGeo = new THREE.BufferGeometry()
      vGeo.setAttribute('position', new THREE.BufferAttribute(vPos, 3))
      vGeo.setAttribute('aSize', new THREE.BufferAttribute(vSz, 1))
      const vMat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0x7c3aed) } },
        vertexShader: PARTICLE_VERT, fragmentShader: PARTICLE_FRAG,
        transparent: true, depthWrite: false,
      })
      scene.add(new THREE.Points(vGeo, vMat))

      // ── Load astronaut GLB ──
      try {
        const loader = new GLTFLoader()
        loader.load('/models/astronaut.glb', (gltf) => {
          astronaut = gltf.scene
          astronaut.scale.setScalar(0.9)
          astronaut.position.set(3.6, -0.8, -0.5)
          astronaut.rotation.y = -0.4
          astronaut.traverse((child) => {
            const mesh = child as THREE.Mesh
            if (mesh.isMesh && mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial
              mat.envMapIntensity = 1.8
              mat.needsUpdate = true
            }
          })
          scene.add(astronaut)
        })
      } catch (_) { /* model optional */ }

      // ── Mouse / resize ──
      const onMouse = (e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
      }
      window.addEventListener('mousemove', onMouse)

      const onResize = () => {
        const W2 = canvas.clientWidth, H2 = canvas.clientHeight
        camera.aspect = W2 / H2
        camera.updateProjectionMatrix()
        renderer.setSize(W2, H2, false)
      }
      window.addEventListener('resize', onResize)

      // ── Animate ──
      function tick() {
        animId = requestAnimationFrame(tick)
        const t = clock.getElapsedTime()

        // Mouse-driven rotation (lerp)
        targetRot.x += (mouse.y * 0.28 - targetRot.x) * 0.04
        targetRot.y += (mouse.x * 0.28 - targetRot.y) * 0.04

        crystalGroup.rotation.x = targetRot.x
        crystalGroup.rotation.y = t * 0.18 + targetRot.y
        crystalGroup.position.y = Math.sin(t * 0.55) * 0.12

        // Orbiting fragments
        crystalGroup.children.forEach((child) => {
          if (child.userData.angle !== undefined) {
            const { angle, r, speed, y } = child.userData
            const a = angle + t * speed
            child.position.set(Math.cos(a) * r, y + Math.sin(t * 0.4) * 0.12, Math.sin(a) * r * 0.6)
            child.rotation.x = t * 0.6
            child.rotation.z = t * 0.4
          }
        })

        // Update shader uniforms
        const icoMesh = crystalGroup.children[0] as THREE.Mesh
        if (icoMesh?.material instanceof THREE.ShaderMaterial) {
          icoMesh.material.uniforms.uTime.value = t
        }

        // Particles
        particles.rotation.y = t * 0.016
        particles.rotation.x = t * 0.008
        scene.children.forEach((obj) => {
          const pts = obj as THREE.Points
          if (pts.isPoints && pts.material instanceof THREE.ShaderMaterial) {
            pts.material.uniforms.uTime.value = t
          }
        })

        // Astronaut float
        if (astronaut) {
          astronaut.position.y = -0.8 + Math.sin(t * 0.4 + 1.2) * 0.18
          astronaut.rotation.y = -0.4 + Math.sin(t * 0.22) * 0.1
        }

        renderer.render(scene, camera)
      }
      tick()

      return () => {
        window.removeEventListener('mousemove', onMouse)
        window.removeEventListener('resize', onResize)
        cancelAnimationFrame(animId)
        renderer.dispose()
      }
    }

    let cleanup: (() => void) | undefined
    init().then((fn) => { cleanup = fn })

    return () => {
      clearTimeout(typingTimer)
      cleanup?.()
    }
  })
</script>

<section id="hero">
  <!-- Text side -->
  <div class="hero-text">
    <p class="section-label">Hello, world</p>
    <h1 class="hero-name">{content.name}</h1>
    <h2 class="hero-title">{content.title}</h2>
    <p class="hero-tagline">{content.tagline}</p>

    <!-- Terminal typewriter -->
    <div class="terminal">
      <span class="terminal-line mono">{displayedLine}<span class="caret">▌</span></span>
    </div>

    <div class="hero-cta">
      <a href="#projects" class="btn btn-primary">View Projects</a>
      <a href="#contact"  class="btn btn-ghost">Get In Touch</a>
    </div>
  </div>

  <!-- 3D canvas side -->
  <div class="hero-canvas-wrap">
    <canvas bind:this={canvas}></canvas>
  </div>

  <!-- Scroll indicator -->
  <div class="scroll-hint">
    <span class="mono">scroll</span>
    <div class="scroll-line"></div>
  </div>
</section>

<style>
  section {
    position: relative;
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 0 clamp(1.5rem, 6vw, 7rem);
    overflow: hidden;
  }

  /* Radial glow behind everything */
  section::before {
    content: '';
    position: absolute;
    top: 10%; left: 5%;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%);
    pointer-events: none;
  }
  section::after {
    content: '';
    position: absolute;
    bottom: 10%; right: 5%;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero-text {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    z-index: 2;
    animation: fadeUp 0.9s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .hero-name {
    font-size: clamp(2.8rem, 5.5vw, 5rem);
    font-weight: 700;
    line-height: 1.05;
    background: linear-gradient(135deg, #fff 30%, rgba(0,212,255,0.85) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeUp 0.9s 0.1s ease both;
  }

  .hero-title {
    font-size: clamp(1rem, 1.8vw, 1.4rem);
    font-weight: 400;
    color: var(--primary);
    font-family: var(--font-mono);
    animation: fadeUp 0.9s 0.2s ease both;
  }

  .hero-tagline {
    font-size: clamp(0.95rem, 1.4vw, 1.1rem);
    color: var(--text-muted);
    max-width: 46ch;
    line-height: 1.7;
    animation: fadeUp 0.9s 0.3s ease both;
  }

  .terminal {
    display: inline-block;
    background: rgba(0,0,0,0.45);
    border: 1px solid rgba(0,212,255,0.18);
    border-radius: var(--radius-sm);
    padding: 0.65rem 1.1rem;
    margin: 0.5rem 0;
    animation: fadeUp 0.9s 0.4s ease both;
    min-width: 300px;
    min-height: 2.8em;
  }

  .terminal-line {
    font-size: 0.82rem;
    color: var(--primary);
  }

  .caret {
    animation: blink 1s step-end infinite;
    opacity: 1;
  }
  @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

  .hero-cta {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 0.8rem;
    animation: fadeUp 0.9s 0.5s ease both;
  }

  /* ── Canvas ── */
  .hero-canvas-wrap {
    position: relative;
    height: 100vh;
  }

  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  /* ── Scroll hint ── */
  .scroll-hint {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-muted);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    animation: fadeUp 1.2s 0.8s ease both;
  }

  .scroll-line {
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, var(--text-muted), transparent);
    animation: pulse-glow 2s ease-in-out infinite;
  }

  @media (max-width: 900px) {
    section {
      grid-template-columns: 1fr;
      padding-top: 7rem;
      padding-bottom: 4rem;
    }
    .hero-canvas-wrap {
      height: 55vw;
      min-height: 300px;
      max-height: 480px;
    }
  }

  @media (max-width: 500px) {
    .hero-name { font-size: 2.4rem; }
    .terminal  { min-width: 0; width: 100%; }
  }
</style>
