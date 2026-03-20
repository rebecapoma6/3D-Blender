import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Float } from '@react-three/drei';
import { Suspense } from 'react';
import Isla from './Isla';

function App() {
  return (
    // Fondo con degradado usando clases de Tailwind (slate-100 a white)
    <div className="relative w-full h-screen bg-radial from-white to-slate-300">
      
      {/* --- NAVBAR ESTILO SHADCN --- */}
      <nav className="absolute top-0 w-full z-10 flex justify-between items-center px-10 py-6 backdrop-blur-md bg-white/30 border-b border-white/20">
        <div className="text-2xl font-black tracking-tighter text-slate-800">
          REBEX<span className="text-blue-600">TECH</span>
        </div>
        <div className="flex gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-black transition-colors">Galería</a>
          <a href="#" className="hover:text-black transition-colors">Historia</a>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-md text-xs hover:bg-slate-800 transition-all">
            Explorar
          </button>
        </div>
      </nav>

      {/* --- TEXTO PRINCIPAL --- */}
      <div className="absolute top-1/4 left-10 z-10 max-w-md pointer-events-none">
        <h1 className="text-6xl font-bold text-slate-900 leading-tight">
          Acueducto <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-slate-500">
            de los Milagros
          </span>
        </h1>
        <p className="mt-4 text-slate-600 text-lg border-l-4 border-blue-500 pl-4">
          Una recreación digital de la ingeniería romana, <br />
          llevada a la web con React y Three.js.
        </p>
      </div>

      {/* --- ESCENARIO 3D --- */}
      <Canvas camera={{ position: [0, 5, 15], fov: 40 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
        
        <Suspense fallback={null}>
          {/* Float hace que la isla flote suavemente, se ve genial */}
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Isla position={[0, -1, 0]} rotation={[0, -Math.PI / 4, 0]} />
          </Float>
          
          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2.5} 
            far={4.5} 
          />
        </Suspense>

        <OrbitControls 
          enablePan={false} 
          minDistance={8} 
          maxDistance={25} 
          autoRotate={true} 
          autoRotateSpeed={0.5} 
        />
      </Canvas>

      {/* --- FOOTER PEQUEÑO --- */}
      <div className="absolute bottom-6 right-10 text-xs text-slate-400 uppercase tracking-widest">
        Desarrollado por Rebeca • 2026
      </div>
    </div>
  );
}

export default App;