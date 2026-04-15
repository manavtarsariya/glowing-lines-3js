import { Canvas, useFrame } from "@react-three/fiber";
import Scene from "./components/Scene";
import FlowingLines from "./components/FlowingLines";

export default function App() {
//   useFrame(({ camera }) => {
//   camera.position.z -= 0.02;
//   if (camera.position.z < 0) camera.position.z = 5;
// });

  return (
    <div className="h-screen w-full bg-black relative overflow-hidden">

      {/* <Canvas camera={{ position: [0, 1, 5] }}>
        <fog attach="fog" args={["#000000", 2, 10]} />
        <Scene />
      </Canvas> */}
      <FlowingLines/>

      {/* Overlay UI */}
      {/* <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-white text-5xl md:text-7xl tracking-[10px] font-light">
          FORT ENERGY
        </h1>
      </div> */}

    </div>
  );
}