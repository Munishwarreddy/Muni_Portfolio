import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

// Section color mapping
const sectionColors = {
    hero: { primary: '#a855f7', secondary: '#6366f1' },
    about: { primary: '#06b6d4', secondary: '#22d3ee' },
    skills: { primary: '#f97316', secondary: '#fb923c' },
    projects: { primary: '#ec4899', secondary: '#f472b6' },
    experience: { primary: '#10b981', secondary: '#34d399' },
    certifications: { primary: '#eab308', secondary: '#facc15' },
    contact: { primary: '#6366f1', secondary: '#818cf8' },
}

function useScrollSection() {
    const [currentSection, setCurrentSection] = useState('hero')
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact']
            const scrollY = window.scrollY
            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0)

            let current = 'hero'
            for (const id of sections) {
                const el = document.getElementById(id)
                if (el && scrollY >= el.offsetTop - 300) {
                    current = id
                }
            }
            setCurrentSection(current)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return { currentSection, scrollProgress }
}

function FloatingGeometry({ position, geometry, color, speed, rotationSpeed, scale = 1 }) {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += rotationSpeed * 0.012
            meshRef.current.rotation.y += rotationSpeed * 0.01
            meshRef.current.rotation.z += rotationSpeed * 0.006
            meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.004
        }
    })

    return (
        <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.0}>
            <mesh ref={meshRef} position={position} scale={scale}>
                {geometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
                {geometry === 'octahedron' && <octahedronGeometry args={[0.8, 0]} />}
                {geometry === 'torus' && <torusGeometry args={[0.7, 0.3, 16, 32]} />}
                {geometry === 'dodecahedron' && <dodecahedronGeometry args={[0.6, 0]} />}
                {geometry === 'tetrahedron' && <tetrahedronGeometry args={[0.9, 0]} />}
                {geometry === 'torusKnot' && <torusKnotGeometry args={[0.5, 0.2, 64, 16]} />}
                {geometry === 'sphere' && <sphereGeometry args={[0.6, 16, 16]} />}
                <meshStandardMaterial
                    color={color}
                    transparent
                    opacity={0.25}
                    wireframe
                    emissive={color}
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    )
}

function GlowingSphere({ position, color, size = 0.3, pulseSpeed = 1 }) {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            const pulse = 0.8 + Math.sin(state.clock.elapsedTime * pulseSpeed) * 0.3
            meshRef.current.scale.setScalar(size * pulse)
        }
    })

    return (
        <mesh ref={meshRef} position={position}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
                color={color}
                transparent
                opacity={0.2}
                emissive={color}
                emissiveIntensity={1.0}
            />
        </mesh>
    )
}

function SectionOrb({ yPosition, color, size = 2.5 }) {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 3
            meshRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.2) * 2 - 8
            const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.15
            meshRef.current.scale.setScalar(size * pulse)
        }
    })

    return (
        <mesh ref={meshRef} position={[0, yPosition, -8]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial
                color={color}
                transparent
                opacity={0.08}
                emissive={color}
                emissiveIntensity={0.8}
            />
        </mesh>
    )
}

function ParticleField({ scrollProgress }) {
    const particlesRef = useRef()
    const count = 350

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50
            pos[i * 3 + 1] = (Math.random() - 0.5) * 120
            pos[i * 3 + 2] = (Math.random() - 0.5) * 25
        }
        return pos
    }, [])

    const colors = useMemo(() => {
        const cols = new Float32Array(count * 3)
        const palette = [
            new THREE.Color('#a855f7'), new THREE.Color('#6366f1'),
            new THREE.Color('#06b6d4'), new THREE.Color('#ec4899'),
            new THREE.Color('#10b981'), new THREE.Color('#f97316'),
            new THREE.Color('#eab308'), new THREE.Color('#22d3ee'),
        ]
        for (let i = 0; i < count; i++) {
            const color = palette[Math.floor(Math.random() * palette.length)]
            cols[i * 3] = color.r
            cols[i * 3 + 1] = color.g
            cols[i * 3 + 2] = color.b
        }
        return cols
    }, [])

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y = state.clock.elapsedTime * 0.03
            particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.015) * 0.15
        }
    })

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={count}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.08}
                vertexColors
                transparent
                opacity={0.9}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    )
}

function FloatingRings({ color, yOffset = 0 }) {
    const groupRef = useRef()

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.x = state.clock.elapsedTime * 0.15
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
            groupRef.current.rotation.z = state.clock.elapsedTime * 0.05
        }
    })

    return (
        <group ref={groupRef} position={[0, yOffset, -10]}>
            {[1.5, 2.2, 3.0].map((radius, i) => (
                <mesh key={i} rotation={[Math.PI / (3 + i), Math.PI / (4 + i), 0]}>
                    <torusGeometry args={[radius, 0.02, 8, 64]} />
                    <meshStandardMaterial
                        color={color}
                        transparent
                        opacity={0.15}
                        emissive={color}
                        emissiveIntensity={0.6}
                    />
                </mesh>
            ))}
        </group>
    )
}

function ConnectionWeb({ scrollProgress }) {
    const linesRef = useRef()
    const lineCount = 25

    const { positions, colors } = useMemo(() => {
        const pos = []
        const cols = []
        const palette = [
            new THREE.Color('#a855f7'), new THREE.Color('#6366f1'),
            new THREE.Color('#06b6d4'), new THREE.Color('#ec4899'),
            new THREE.Color('#10b981'),
        ]
        for (let i = 0; i < lineCount; i++) {
            const x1 = (Math.random() - 0.5) * 40
            const y1 = (Math.random() - 0.5) * 100
            const z1 = (Math.random() - 0.5) * 20
            const x2 = x1 + (Math.random() - 0.5) * 12
            const y2 = y1 + (Math.random() - 0.5) * 12
            const z2 = z1 + (Math.random() - 0.5) * 8
            pos.push(new THREE.Vector3(x1, y1, z1), new THREE.Vector3(x2, y2, z2))
            const color = palette[Math.floor(Math.random() * palette.length)]
            cols.push(color.r, color.g, color.b, color.r, color.g, color.b)
        }
        return {
            positions: pos,
            colors: new Float32Array(cols),
        }
    }, [])

    useFrame((state) => {
        if (linesRef.current) {
            linesRef.current.rotation.y = state.clock.elapsedTime * 0.015
        }
    })

    return (
        <lineSegments ref={linesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length}
                    array={new Float32Array(positions.flatMap((v) => [v.x, v.y, v.z]))}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={lineCount * 2}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineBasicMaterial
                vertexColors
                transparent
                opacity={0.18}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </lineSegments>
    )
}

function DynamicLights({ currentSection }) {
    const light1Ref = useRef()
    const light2Ref = useRef()
    const targetColor1 = useRef(new THREE.Color('#a855f7'))
    const targetColor2 = useRef(new THREE.Color('#6366f1'))
    const currentColor1 = useRef(new THREE.Color('#a855f7'))
    const currentColor2 = useRef(new THREE.Color('#6366f1'))

    useEffect(() => {
        const colors = sectionColors[currentSection] || sectionColors.hero
        targetColor1.current.set(colors.primary)
        targetColor2.current.set(colors.secondary)
    }, [currentSection])

    useFrame((state) => {
        currentColor1.current.lerp(targetColor1.current, 0.03)
        currentColor2.current.lerp(targetColor2.current, 0.03)

        if (light1Ref.current) {
            light1Ref.current.color.copy(currentColor1.current)
            light1Ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 15
            light1Ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.2) * 10
        }
        if (light2Ref.current) {
            light2Ref.current.color.copy(currentColor2.current)
            light2Ref.current.position.x = Math.cos(state.clock.elapsedTime * 0.25) * 15
            light2Ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 10
        }
    })

    return (
        <>
            <pointLight ref={light1Ref} position={[10, 10, 10]} intensity={1.2} distance={50} />
            <pointLight ref={light2Ref} position={[-10, -10, -10]} intensity={0.8} distance={50} />
        </>
    )
}

function Scene({ currentSection, scrollProgress }) {
    const groupRef = useRef()

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.02
            groupRef.current.position.y = -scrollProgress * 8 + Math.sin(state.clock.elapsedTime * 0.1) * 0.5
        }
    })

    // Geometries spread across entire scroll for each section zone
    const geometries = [
        // Hero zone (top)
        { pos: [-7, 10, -6], geo: 'icosahedron', color: '#a855f7', speed: 1.2, rot: 0.5, scale: 1.3 },
        { pos: [8, 8, -8], geo: 'torusKnot', color: '#6366f1', speed: 0.8, rot: 0.7, scale: 1.0 },
        { pos: [3, 12, -5], geo: 'sphere', color: '#a855f7', speed: 1.0, rot: 0.4, scale: 0.8 },

        // About zone
        { pos: [-5, 2, -7], geo: 'octahedron', color: '#06b6d4', speed: 0.9, rot: 0.6, scale: 1.2 },
        { pos: [6, 0, -9], geo: 'torus', color: '#22d3ee', speed: 1.1, rot: 0.5, scale: 1.0 },

        // Skills zone
        { pos: [-8, -6, -5], geo: 'dodecahedron', color: '#f97316', speed: 1.0, rot: 0.8, scale: 1.1 },
        { pos: [7, -8, -7], geo: 'tetrahedron', color: '#fb923c', speed: 0.7, rot: 0.4, scale: 1.0 },

        // Projects zone
        { pos: [-4, -14, -6], geo: 'torusKnot', color: '#ec4899', speed: 0.8, rot: 0.6, scale: 1.0 },
        { pos: [5, -16, -8], geo: 'icosahedron', color: '#f472b6', speed: 1.2, rot: 0.3, scale: 1.2 },

        // Experience zone
        { pos: [-6, -22, -7], geo: 'torus', color: '#10b981', speed: 0.9, rot: 0.5, scale: 1.1 },
        { pos: [8, -24, -5], geo: 'octahedron', color: '#34d399', speed: 1.0, rot: 0.7, scale: 0.9 },

        // Certifications zone
        { pos: [-7, -30, -6], geo: 'sphere', color: '#eab308', speed: 1.1, rot: 0.4, scale: 1.0 },
        { pos: [6, -32, -8], geo: 'dodecahedron', color: '#facc15', speed: 0.8, rot: 0.6, scale: 1.1 },

        // Contact zone
        { pos: [-5, -38, -5], geo: 'tetrahedron', color: '#6366f1', speed: 0.7, rot: 0.8, scale: 1.2 },
        { pos: [7, -40, -9], geo: 'torusKnot', color: '#818cf8', speed: 1.3, rot: 0.5, scale: 1.0 },
    ]

    return (
        <group ref={groupRef}>
            <DynamicLights currentSection={currentSection} />

            {geometries.map((g, i) => (
                <FloatingGeometry
                    key={i}
                    position={g.pos}
                    geometry={g.geo}
                    color={g.color}
                    speed={g.speed}
                    rotationSpeed={g.rot}
                    scale={g.scale}
                />
            ))}

            {/* Glowing orbs per section zone */}
            <GlowingSphere position={[-3, 9, -4]} color="#a855f7" size={0.5} pulseSpeed={0.8} />
            <GlowingSphere position={[4, 1, -5]} color="#06b6d4" size={0.4} pulseSpeed={1.0} />
            <GlowingSphere position={[-6, -7, -3]} color="#f97316" size={0.45} pulseSpeed={0.9} />
            <GlowingSphere position={[3, -15, -4]} color="#ec4899" size={0.5} pulseSpeed={1.1} />
            <GlowingSphere position={[-4, -23, -5]} color="#10b981" size={0.4} pulseSpeed={0.7} />
            <GlowingSphere position={[5, -31, -3]} color="#eab308" size={0.45} pulseSpeed={1.0} />
            <GlowingSphere position={[-3, -39, -4]} color="#6366f1" size={0.5} pulseSpeed={0.8} />

            {/* Large soft orbs per section */}
            <SectionOrb yPosition={8} color="#a855f7" size={3} />
            <SectionOrb yPosition={0} color="#06b6d4" size={2.5} />
            <SectionOrb yPosition={-8} color="#f97316" size={2.8} />
            <SectionOrb yPosition={-16} color="#ec4899" size={2.5} />
            <SectionOrb yPosition={-24} color="#10b981" size={3} />
            <SectionOrb yPosition={-32} color="#eab308" size={2.5} />
            <SectionOrb yPosition={-40} color="#6366f1" size={2.8} />

            {/* Floating rings per section */}
            <FloatingRings color="#a855f7" yOffset={10} />
            <FloatingRings color="#06b6d4" yOffset={1} />
            <FloatingRings color="#f97316" yOffset={-7} />
            <FloatingRings color="#ec4899" yOffset={-15} />
            <FloatingRings color="#10b981" yOffset={-23} />
            <FloatingRings color="#eab308" yOffset={-31} />
            <FloatingRings color="#6366f1" yOffset={-39} />

            <ParticleField scrollProgress={scrollProgress} />
            <ConnectionWeb scrollProgress={scrollProgress} />
        </group>
    )
}

export default function Background3D() {
    const { currentSection, scrollProgress } = useScrollSection()

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        >
            <Canvas
                camera={{ position: [0, 0, 14], fov: 60 }}
                gl={{ alpha: true, antialias: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.3} />
                <Stars
                    radius={60}
                    depth={60}
                    count={2500}
                    factor={4}
                    saturation={0.8}
                    fade
                    speed={0.8}
                />
                <Scene currentSection={currentSection} scrollProgress={scrollProgress} />
            </Canvas>
        </div>
    )
}
