import * as THREE from 'three'
import { type JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import type { GLTF } from 'three-stdlib'

// Definimos qué hay dentro de tu archivo GLB para que TS no sufra
type GLTFResult = GLTF & {
  nodes: {
    [key: string]: any
  }
  materials: {
    [key: string]: THREE.Material
  }
}

export default function Isla(props: JSX.IntrinsicElements['group']) {
  const { nodes, materials } = useGLTF('/Isla.glb') as unknown as GLTFResult

  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.Cube.geometry} material={materials.Material} position={[-2.172, 1.591, -1.497]} />
      <mesh geometry={nodes.Cube001.geometry} material={materials['Material.002']} position={[-2.189, 1.954, -1.65]} />
      <mesh geometry={nodes.Cube002.geometry} material={materials['Material.001']} position={[5.857, 1.252, -2.237]} />
      <mesh geometry={nodes.Cube003.geometry} material={materials['Material.013']} position={[-7.2, 4.015, 3.227]} />
      <mesh geometry={nodes.Cube004.geometry} material={materials['Material.014']} position={[-7.636, 0.632, 1.789]} />
      <mesh geometry={nodes.Text.geometry} material={materials['Material.012']} position={[-10.748, 3.63, 2.815]} rotation={[Math.PI / 2, 0.601, 0]} scale={0.745} />
      <mesh geometry={nodes.Isla.geometry} material={materials['Material.005']} position={[-0.171, 0.128, 0.03]} />
      <mesh geometry={nodes.Agua.geometry} material={materials['Material.003']} position={[9.859, 0.283, -0.003]} />
      <mesh geometry={nodes.Roca_1.geometry} material={materials['Material.007']} position={[9.132, 0.633, -1.666]} />
      <mesh geometry={nodes.Roca_2.geometry} material={materials['Material.004']} position={[9.126, 0.616, 1.495]} rotation={[0.146, 0.109, -0.06]} scale={1.48} />
      <mesh geometry={nodes.Roca_3.geometry} material={materials['Material.006']} position={[8.532, 0.552, -0.287]} rotation={[2.944, 0.744, -3.051]} scale={1.714} />
      <mesh geometry={nodes.Arbol.geometry} material={materials['Material.009']} position={[2.763, 3.493, -0.497]} rotation={[0.082, -0.188, 0.015]} scale={[0.778, 0.426, 0.778]} />
      <mesh geometry={nodes.Arbol001.geometry} material={materials['Material.010']} position={[-4.841, 2.984, 0.005]} rotation={[2.941, 1.156, -2.958]} scale={[0.612, 0.335, 0.612]} />
      <mesh geometry={nodes.Arbol002.geometry} material={materials['Material.008']} position={[4.31, 3.399, -0.625]} rotation={[0.082, -0.188, 0.015]} scale={[0.778, 0.426, 0.778]} />
    </group>
  )
}

useGLTF.preload('/Isla.glb')