'use client'

import { useEffect, useRef } from 'react'

// Simple 3D flow/timeline: columns for AC/NC/1AR/NR/2AR with animated highlight
export default function FlowTimeline3D() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cleanup = () => {}
    let mounted = true
    ;(async () => {
      const THREE = await import('three')
      if (!mounted || !containerRef.current) return

      const container = containerRef.current
      const width = container.clientWidth
      const height = Math.max(220, Math.floor(container.clientWidth * 0.45))

      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0x0b0b0b)

      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
      camera.position.set(0, 2.2, 6)

      const renderer = new THREE.WebGLRenderer({ antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      const ambient = new THREE.AmbientLight(0xffffff, 0.6)
      const dir = new THREE.DirectionalLight(0xffffff, 0.6)
      dir.position.set(2, 3, 1)
      scene.add(ambient, dir)

      // Base
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(8, 0.1, 2),
        new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.9 })
      )
      base.position.y = -1
      scene.add(base)

      // Columns representing speech time/importance heuristics
      const labels = ['1AC', '1NC', '1AR', 'NR', '2AR']
      const heights = [1.4, 1.8, 1.1, 2.0, 0.9] // relative emphasis
      const colors = [0x66ccff, 0xffaa66, 0x66ffcc, 0xdd77aa, 0xaacc55]
      const columns: { mesh: { position: { x: number; y: number; z: number }; scale: { y: number }; material?: { emissive?: { setHex?: (v: number) => void } } }; label: string }[] = []
      const geo = new THREE.BoxGeometry(0.8, 1, 0.8)

      labels.forEach((label, i) => {
        const mat = new THREE.MeshStandardMaterial({ color: colors[i], metalness: 0.2, roughness: 0.6 })
        const m = new THREE.Mesh(geo, mat)
        m.position.set(-3.2 + i * 1.6, -0.5 + heights[i] / 2, 0)
        m.scale.y = heights[i]
        scene.add(m)
        columns.push({ mesh: m, label })
      })

      // Highlight ring
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.04, 8, 32),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      )
      ring.rotation.x = Math.PI / 2
      scene.add(ring)

      let idx = 0
      const t0 = performance.now()
      let raf = 0
      const animate = () => {
        const t = (performance.now() - t0) / 1000
        const dwell = 1.6
        const total = labels.length * dwell
        const phase = (t % total) / dwell
        idx = Math.floor(phase)
        const target = columns[idx]?.mesh
        if (target) {
          ring.position.set(target.position.x, target.position.y + target.scale.y * 0.55, target.position.z)
          ring.material.color.setHex(0xffffff)
          target.material?.emissive?.setHex?.(0x222222)
        }
        renderer.render(scene, camera)
        raf = requestAnimationFrame(animate)
      }
      animate()

      const onResize = () => {
        const w = container.clientWidth
        const h = Math.max(220, Math.floor(container.clientWidth * 0.45))
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', onResize)
        renderer.dispose()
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
      <div className="text-sm mb-2 text-neutral-300">Flow/time emphasis (3D): columns highlight in order to suggest focus by speech.</div>
      <div ref={containerRef} className="w-full rounded-lg border border-white/10 bg-black/30" />
    </div>
  )
}

