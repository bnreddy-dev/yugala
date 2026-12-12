import React, { useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function DeepGalaxy({ count = 1800 }) {
  const pointsRef = useRef()

  const starTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)')
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)
    return new THREE.CanvasTexture(canvas)
  }, [])

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const sz = new Float32Array(count)

    const colorWhite = new THREE.Color('#ffffff')
    const colorGold = new THREE.Color('#ffd166')
    const colorCyan = new THREE.Color('#00f0ff')
    const colorIndigo = new THREE.Color('#3a0ca3')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = Math.random() * 30
      const spinAngle = radius * 0.4
      const branchAngle = ((i % 3) * Math.PI * 2) / 3

      const spread = 0.5 * radius
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * (spread * 0.35)
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread

      pos[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX
      pos[i3 + 1] = randomY
      pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ - 12

      const mixedColor = colorWhite.clone()
      if (radius < 6) {
        mixedColor.lerp(colorGold, 0.85)
      } else if (radius < 16) {
        mixedColor.lerp(colorCyan, 0.75)
      } else {
        mixedColor.lerp(colorIndigo, 0.85)
      }

      col[i3] = mixedColor.r
      col[i3 + 1] = mixedColor.g
      col[i3 + 2] = mixedColor.b

      sz[i] = Math.random() * 0.35 + 0.1
    }
    return [pos, col, sz]
  }, [count])

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015
      pointsRef.current.rotation.z += delta * 0.005
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.24} map={starTexture} vertexColors transparent opacity={0.65} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  )
}

function RealSudarshanaChakra({ position = [0, 0, -16], scale = 1.9 }) {
  const chakraMeshRef = useRef()
  const chakraTexture = useLoader(THREE.TextureLoader, './assets/sudarshana_chakra.jpg')

  useFrame((state, delta) => {
    if (chakraMeshRef.current) {
      chakraMeshRef.current.rotation.z -= delta * 0.45
      chakraMeshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12 + 0.06
      chakraMeshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.14
    }
  })

  return (
    <group position={position} scale={scale}>
      <pointLight color="#ffd166" intensity={3.5} distance={24} position={[0, 0, 2]} />
      <pointLight color="#00f0ff" intensity={2.5} distance={24} position={[0, 0, 2]} />
      <mesh ref={chakraMeshRef}>
        <planeGeometry args={[10.5, 10.5]} />
        <meshBasicMaterial map={chakraTexture} transparent blending={THREE.AdditiveBlending} opacity={0.78} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// 3. Floating 3D Comic Book Cover Tiles
function FloatingBookCover({ position, rotation, imageUrl, accentColor = '#ffd166' }) {
  const texture = useLoader(THREE.TextureLoader, imageUrl)

  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.4}>
      <group position={position} rotation={rotation}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.2, 4.5, 0.1]} />
          <meshStandardMaterial color="#05091a" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[3.0, 4.3]} />
          <meshBasicMaterial map={texture} />
        </mesh>
        <pointLight color={accentColor} distance={3} intensity={0.6} position={[0, 0, 0.6]} />
      </group>
    </Float>
  )
}

// The studio hub must represent every Yugala category, not only the live
// comics catalogue. These generated tiles are category identities, not
// fake product covers: each one carries its own colour, motif and label.
const CATEGORY_TILES = [
  {
    slug: 'comics',
    image: './assets/tiles/tile-comics.webp',
    video: './assets/tiles/tile-comics.mp4',
    label: 'COMICS',
    sublabel: 'Graphic stories',
    colors: ['#1b0b38', '#4c1d95'],
    accent: '#ffd166',
    text: '#fff7d6',
    motif: 'panels',
    position: [-4.9, 1.55, -2.6],
    rotation: [0, 0.48, 0.04],
    scale: 0.8,
  },
  {
    slug: 'books',
    image: './assets/tiles/tile-books.webp',
    video: './assets/tiles/tile-books.mp4',
    label: 'BOOKS',
    sublabel: 'Novels & stories',
    colors: ['#f7f1e3', '#e7d3ab'],
    accent: '#8a6a2f',
    text: '#4a3220',
    motif: 'book',
    position: [4.9, 1.4, -3.4],
    rotation: [0, -0.48, -0.03],
    scale: 0.8,
  },
  {
    slug: 'journals',
    image: './assets/tiles/tile-journals.webp',
    video: './assets/tiles/tile-journals.mp4',
    label: 'JOURNALS',
    sublabel: 'Write & reflect',
    colors: ['#ffffff', '#d4d4d8'],
    accent: '#52525b',
    text: '#27272a',
    motif: 'journal',
    position: [-5.35, -1.85, -6.8],
    rotation: [0.03, 0.55, -0.04],
    scale: 0.76,
  },
  {
    slug: 'pre-learning',
    image: './assets/tiles/tile-pre-learning.webp',
    video: './assets/tiles/tile-pre-learning.mp4',
    label: 'PRE-LEARNING',
    sublabel: 'Play & learn',
    colors: ['#fcd34d', '#f59e0b'],
    accent: '#1e3a8a',
    text: '#172554',
    motif: 'shapes',
    position: [5.35, -1.8, -7.4],
    rotation: [-0.02, -0.55, 0.04],
    scale: 0.76,
  },
  {
    slug: 'colouring',
    image: './assets/tiles/tile-colouring.webp',
    video: './assets/tiles/tile-colouring.mp4',
    label: 'COLOURING',
    sublabel: 'Colour & create',
    colors: ['#fbcfe8', '#bae6fd'],
    accent: '#7e22ce',
    text: '#581c87',
    motif: 'palette',
    position: [0, -3.05, -9.5],
    rotation: [0.08, 0, 0],
    scale: 0.68,
  },
]

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function drawCategoryMotif(ctx, tile) {
  ctx.save()
  ctx.strokeStyle = tile.accent
  ctx.fillStyle = tile.accent
  ctx.lineWidth = 10
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (tile.motif === 'panels') {
    const panels = [
      [118, 190, 126, 112],
      [268, 190, 126, 112],
      [118, 326, 126, 112],
      [268, 326, 126, 112],
    ]
    panels.forEach(([x, y, width, height], index) => {
      roundedRect(ctx, x, y, width, height, 14)
      ctx.globalAlpha = index === 0 ? 0.95 : 0.72
      ctx.stroke()
    })
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(181, 246, 34, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(292, 414)
    ctx.lineTo(331, 350)
    ctx.lineTo(370, 414)
    ctx.closePath()
    ctx.stroke()
  }

  if (tile.motif === 'book') {
    ctx.beginPath()
    ctx.moveTo(256, 238)
    ctx.bezierCurveTo(205, 205, 155, 198, 112, 216)
    ctx.lineTo(112, 414)
    ctx.bezierCurveTo(155, 396, 205, 403, 256, 436)
    ctx.bezierCurveTo(307, 403, 357, 396, 400, 414)
    ctx.lineTo(400, 216)
    ctx.bezierCurveTo(357, 198, 307, 205, 256, 238)
    ctx.closePath()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(256, 238)
    ctx.lineTo(256, 436)
    ctx.stroke()
    ctx.globalAlpha = 0.55
    ;[270, 306, 342].forEach((y) => {
      ctx.beginPath()
      ctx.moveTo(142, y)
      ctx.quadraticCurveTo(190, y - 14, 228, y + 8)
      ctx.moveTo(284, y + 8)
      ctx.quadraticCurveTo(322, y - 14, 370, y)
      ctx.stroke()
    })
  }

  if (tile.motif === 'journal') {
    roundedRect(ctx, 132, 178, 248, 286, 18)
    ctx.stroke()
    ctx.globalAlpha = 0.5
    ;[248, 296, 344, 392].forEach((y) => {
      ctx.beginPath()
      ctx.moveTo(184, y)
      ctx.lineTo(330, y)
      ctx.stroke()
    })
    ctx.globalAlpha = 1
    ;[218, 266, 314, 362, 410].forEach((y) => {
      ctx.beginPath()
      ctx.arc(132, y, 9, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.beginPath()
    ctx.moveTo(318, 442)
    ctx.lineTo(414, 346)
    ctx.lineTo(442, 374)
    ctx.lineTo(346, 470)
    ctx.closePath()
    ctx.fill()
  }

  if (tile.motif === 'shapes') {
    ctx.beginPath()
    ctx.arc(176, 268, 58, 0, Math.PI * 2)
    ctx.fillStyle = '#2563eb'
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(338, 202)
    ctx.lineTo(414, 334)
    ctx.lineTo(262, 334)
    ctx.closePath()
    ctx.fillStyle = '#dc2626'
    ctx.fill()
    roundedRect(ctx, 128, 370, 104, 104, 16)
    ctx.fillStyle = '#16a34a'
    ctx.fill()
    ctx.beginPath()
    for (let i = 0; i < 10; i += 1) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5
      const radius = i % 2 === 0 ? 62 : 28
      const x = 338 + Math.cos(angle) * radius
      const y = 422 + Math.sin(angle) * radius
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fillStyle = '#7e22ce'
    ctx.fill()
  }

  if (tile.motif === 'palette') {
    const paints = [
      ['#ef4444', 174, 250],
      ['#f59e0b', 256, 216],
      ['#22c55e', 338, 250],
      ['#3b82f6', 368, 342],
      ['#a855f7', 300, 414],
      ['#ec4899', 202, 414],
      ['#06b6d4', 144, 342],
    ]
    paints.forEach(([color, x, y]) => {
      ctx.beginPath()
      ctx.arc(x, y, 43, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x - 13, y - 14, 11, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.fill()
    })
    ctx.beginPath()
    ctx.arc(256, 326, 34, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.strokeStyle = tile.accent
    ctx.stroke()
  }

  ctx.restore()
}

function createCategoryTexture(tile) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 720
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createLinearGradient(0, 0, 512, 720)
  gradient.addColorStop(0, tile.colors[0])
  gradient.addColorStop(1, tile.colors[1])
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 720)

  ctx.globalAlpha = 0.16
  ctx.strokeStyle = tile.accent
  ctx.lineWidth = 2
  for (let x = -720; x < 512; x += 54) {
    ctx.beginPath()
    ctx.moveTo(x, 720)
    ctx.lineTo(x + 720, 0)
    ctx.stroke()
  }
  ctx.globalAlpha = 1

  roundedRect(ctx, 28, 28, 456, 664, 28)
  ctx.strokeStyle = tile.accent
  ctx.lineWidth = 5
  ctx.stroke()

  ctx.fillStyle = tile.text
  ctx.textAlign = 'center'
  ctx.font = '700 25px Inter, Arial, sans-serif'
  ctx.fillText('Y U G A L A   S T U D I O', 256, 88)

  drawCategoryMotif(ctx, tile)

  ctx.fillStyle = tile.text
  ctx.font = tile.label.length > 10 ? '900 43px Cinzel, Georgia, serif' : '900 54px Cinzel, Georgia, serif'
  ctx.fillText(tile.label, 256, 586)
  ctx.globalAlpha = 0.78
  ctx.font = '500 27px Inter, Arial, sans-serif'
  ctx.fillText(tile.sublabel, 256, 632)
  ctx.globalAlpha = 1

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

// Animated tile art: generated illustration brought to life as a short
// looping video texture. The still image paints first; the video swaps in
// when it can play. Reduced-motion visitors keep the still.
function useTileTexture(tile, delay = 0) {
  const [texture, setTexture] = React.useState(null)

  useEffect(() => {
    let disposed = false
    let video = null
    let videoTexture = null

    const applyCrop = (tex) => {
      // Tile plane is 2.58 x 3.7 (ratio 0.697); art is taller, so crop
      // the sides instead of stretching.
      tex.wrapS = THREE.ClampToEdgeWrapping
      tex.wrapT = THREE.ClampToEdgeWrapping
      tex.repeat.set(0.84, 1)
      tex.offset.set(0.08, 0)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    }

    // Load tile art one by one so the page paints fast on cold boot;
    // each tile fades in as its image arrives.
    let imageTexture = null
    const loadTimer = setTimeout(() => {
      if (disposed) return
      imageTexture = applyCrop(new THREE.TextureLoader().load(tile.image))
      setTexture(imageTexture)
    }, delay)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Only load the animated version once it actually exists on the site;
    // until then the still illustration carries the tile.
    if (!reduced && tile.video) {
      fetch(tile.video, { method: 'HEAD' })
        .then((res) => {
          if (!res.ok || disposed) return
          startVideo()
        })
        .catch(() => {})
    }

    function startVideo() {
      video = document.createElement('video')
      video.src = tile.video
      video.muted = true
      video.loop = true
      video.playsInline = true
      video.preload = 'auto'
      video.crossOrigin = 'anonymous'
      video.addEventListener('canplay', () => {
        if (disposed) return
        videoTexture = applyCrop(new THREE.VideoTexture(video))
        setTexture(videoTexture)
        video.play().catch(() => {})
      })
      video.load()
    }

    return () => {
      disposed = true
      clearTimeout(loadTimer)
      if (video) {
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
      if (videoTexture) videoTexture.dispose()
      if (imageTexture) imageTexture.dispose()
    }
  }, [tile, delay])

  return texture
}

function FloatingCategoryTile({ tile, position, rotation, scale = 1, loadDelay = 0 }) {
  const texture = useTileTexture(tile, loadDelay)

  return (
    <Float speed={1.35} rotationIntensity={0.16} floatIntensity={0.34}>
      <group position={position} rotation={rotation} scale={scale}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.75, 3.88, 0.1]} />
          <meshStandardMaterial color="#05091a" roughness={0.6} metalness={0.2} />
        </mesh>
        {texture && (
          <mesh position={[0, 0, 0.06]}>
            <planeGeometry args={[2.58, 3.7]} />
            <meshBasicMaterial map={texture} transparent opacity={0.92} />
          </mesh>
        )}
        <pointLight color={tile.accent} distance={3.2} intensity={0.55} position={[0, 0, 0.65]} />
      </group>
    </Float>
  )
}

function HubCategoryTiles() {
  const { size } = useThree()
  const aspect = size.width / Math.max(size.height, 1)
  const spread = aspect < 0.75 ? 0.38 : aspect < 1.15 ? 0.72 : 1
  const tileScale = aspect < 0.75 ? 0.66 : aspect < 1.15 ? 0.86 : 1

  return (
    <>
      {CATEGORY_TILES.map((tile, i) => (
        <FloatingCategoryTile
          key={tile.slug}
          tile={tile}
          position={[
            tile.position[0] * spread,
            tile.slug === 'colouring' && aspect < 0.75
              ? -2.35
              : tile.position[1],
            tile.position[2],
          ]}
          rotation={tile.rotation}
          scale={tile.scale * tileScale}
          loadDelay={i * 350}
        />
      ))}
    </>
  )
}

function CameraSplineRig({ scrollProgress }) {
  const { camera } = useThree()

  const spline = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 9),          
      new THREE.Vector3(-3.2, 1.0, 2),     
      new THREE.Vector3(3.5, -0.8, -5),    
      new THREE.Vector3(-2.0, 0.6, -10),   
      new THREE.Vector3(0, 0.3, -12.5),    
    ])
  }, [])

  const currentLookAt = useRef(new THREE.Vector3(0, 0, -16))

  useFrame((state) => {
    const t = THREE.MathUtils.clamp(scrollProgress.current, 0, 1)
    const targetPos = spline.getPointAt(t)

    const targetLookAt = new THREE.Vector3(
      Math.sin(t * Math.PI) * 0.4,
      -t * 0.2,
      -16
    )

    camera.position.lerp(targetPos, 0.06)
    camera.position.x += state.pointer.x * 0.35
    camera.position.y += state.pointer.y * 0.3

    currentLookAt.current.lerp(targetLookAt, 0.06)
    camera.lookAt(currentLookAt.current)
  })

  return null
}

export default function ThreeBackground({ scrollProgress, route = 'hub' }) {
  // Route-aware background tiles:
  // - Hub: all five studio categories, so the studio does not look
  //   comics-only.
  // - Comics: the Kalpa Saga trilogy covers, in order 3, 2, 1.
  // - Other categories: only that category's identity tile.
  const TILE_1_LATEST = "./reader-book03/pages/00_cover.jpg"
  const TILE_2_PREVIOUS = "./reader-book02/pages/00_cover.jpg"
  const TILE_3_OLDER = "./reader/pages/00_cover.jpg"
  const activeCategoryTile = CATEGORY_TILES.find((tile) => tile.slug === route)

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-10 bg-cosmic-950 overflow-hidden">
      <React.Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 9], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <color attach="background" args={['#02040a']} />
          <ambientLight intensity={0.35} />

          <DeepGalaxy count={3800} />

          {route === 'hub' && <HubCategoryTiles />}

          {route === 'comics' && (
            <>
              {/* 3 Floating Book Covers in reverse chronological 3, 2, 1 order */}
              {/* Tile 1: Book 03 (Front, Z=2) */}
              <FloatingBookCover position={[-2.8, 0.6, 2]} rotation={[0, 0.4, 0.03]} accentColor="#ffd166" imageUrl={TILE_1_LATEST} />
              {/* Tile 2: Book 02 (Middle, Z=-5) */}
              <FloatingBookCover position={[3.2, -0.6, -5]} rotation={[0, -0.45, -0.04]} accentColor="#00f0ff" imageUrl={TILE_2_PREVIOUS} />
              {/* Tile 3: Book 01 (Back, Z=-11) */}
              <FloatingBookCover position={[-2.4, 0.8, -11]} rotation={[0.04, 0.35, 0.02]} accentColor="#e76f51" imageUrl={TILE_3_OLDER} />
            </>
          )}

          {route !== 'hub' && route !== 'comics' && activeCategoryTile && (
            <FloatingCategoryTile
              tile={activeCategoryTile}
              position={[4.1, 0.35, -5.5]}
              rotation={[0, -0.5, -0.03]}
              scale={0.9}
            />
          )}

          <RealSudarshanaChakra position={[0, 0, -16]} scale={1.9} />
          <CameraSplineRig scrollProgress={scrollProgress} />
        </Canvas>
      </React.Suspense>

      <div className="absolute inset-0 bg-gradient-to-t from-cosmic-950 via-cosmic-950/40 to-cosmic-950/85 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-cosmic-950/60 to-cosmic-950 pointer-events-none" />
      <div className="absolute inset-0 bg-cosmic-950/25 pointer-events-none" />
    </div>
  )
}
