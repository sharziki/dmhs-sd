'use client'

import { useEffect, useRef } from 'react'

// Minimal Three.js weighing visualizer (no extra libs)
export default function Weighing3D() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cleanup = () => {}
    let mounted = true
    ;(async () => {
      const THREE = await import('three')

      if (!mounted || !containerRef.current) return

      const container = containerRef.current
      const width = container.clientWidth
      const height = Math.max(240, Math.floor(container.clientWidth * 0.5))

      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0x0b0b0b)

      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
      camera.position.set(0, 1.8, 5)

      const renderer = new THREE.WebGLRenderer({ antialias: true })
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.6)
      scene.add(ambient)
      const dir = new THREE.DirectionalLight(0xffffff, 0.6)
      dir.position.set(2, 3, 2)
      scene.add(dir)

      // Ground
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.1, roughness: 0.9 })
      )
      ground.rotation.x = -Math.PI / 2
      ground.position.y = -1
      scene.add(ground)

      // Stand
      const stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 2, 16),
        new THREE.MeshStandardMaterial({ color: 0x8888ff })
      )
      scene.add(stand)

      // Beam (the balance)
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.08, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x66ccff, metalness: 0.3, roughness: 0.6 })
      )
      beam.position.y = 0.7
      scene.add(beam)

      // Plates
      const plateGeom = new THREE.BoxGeometry(0.8, 0.05, 0.8)
      const plateMatL = new THREE.MeshStandardMaterial({ color: 0x55ddaa })
      const plateMatR = new THREE.MeshStandardMaterial({ color: 0xdd7799 })
      const plateL = new THREE.Mesh(plateGeom, plateMatL)
      const plateR = new THREE.Mesh(plateGeom, plateMatR)
      plateL.position.set(-1.4, 0.45, 0)
      plateR.position.set(1.4, 0.45, 0)
      scene.add(plateL)
      scene.add(plateR)

      // Weights (visual mass)
      const weightGeom = new THREE.BoxGeometry(0.4, 0.4, 0.4)
      const weightL = new THREE.Mesh(weightGeom, new THREE.MeshStandardMaterial({ color: 0x00ffaa }))
      const weightR = new THREE.Mesh(weightGeom, new THREE.MeshStandardMaterial({ color: 0xff4499 }))
      weightL.position.set(-1.4, 0.7, 0)
      weightR.position.set(1.4, 0.7, 0)
      scene.add(weightL)
      scene.add(weightR)

      // Animate a simple tilt representing comparative weighing
      const start = performance.now()
      let raf = 0
      const animate = () => {
        const t = (performance.now() - start) / 1000
        // Simulate weighing swing between arguments (ease to a biased angle)
        const bias = 0.25 // positive = right heavier, negative = left heavier
        const swing = Math.sin(t * 1.2) * 0.05
        const angle = bias + swing
        beam.rotation.z = angle
        plateL.position.y = 0.45 + Math.sin(angle) * 0.4
        plateR.position.y = 0.45 - Math.sin(angle) * 0.4
        weightL.position.y = plateL.position.y + 0.25
        weightR.position.y = plateR.position.y + 0.25

        renderer.render(scene, camera)
        raf = requestAnimationFrame(animate)
      }
      animate()

      const onResize = () => {
        if (!container) return
        const w = container.clientWidth
        const h = Math.max(240, Math.floor(container.clientWidth * 0.5))
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', onResize)
        renderer.dispose()
        scene.traverse((obj) => {
          const mesh = obj as unknown as { geometry?: { dispose?: () => void }; material?: { dispose?: () => void } | { dispose?: () => void }[] }
          const geom = mesh.geometry as { dispose?: () => void } | undefined
          const material = mesh.material as { dispose?: () => void } | { dispose?: () => void }[] | undefined
          if (geom) geom.dispose?.()
          if (material) {
            const m = material
            if (Array.isArray(m)) m.forEach((mi) => mi.dispose?.())
            else m.dispose?.()
          }
        })
        container.innerHTML = ''
      }
    })()

    return () => {
      mounted = false
      cleanup()
    }
  }, [])

  return (
    <div>
      <div className="text-sm mb-2 text-neutral-300">Weighing visualizer (3D): right plate slightly heavier (net benefit / magnitude).</div>
      <div ref={containerRef} className="w-full rounded-lg border border-white/10 bg-black/30" />
    </div>
  )
}

