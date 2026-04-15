import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

export default function Scene() {
  const lines = useMemo(() => {
    const seededRandom = (seed) => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    const arr = [];

    for (let i = 0; i < 80; i++) {
      const angle = seededRandom(i) * Math.PI * 2;
      const spread = seededRandom(i + 1000) * 2;

      // CONTROL POINTS (this is the magic)
      const points = [
        new THREE.Vector3(0, 0, 0), // origin
        new THREE.Vector3(
          Math.cos(angle) * spread,
          1,
          -2
        ),
        new THREE.Vector3(
          Math.cos(angle) * spread * 1.5,
          3,
          -5
        ),
      ];

      const curve = new THREE.CatmullRomCurve3(points);

      const geometry = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(50)
      );

      arr.push({
        geometry,
        speed: 0.01 + seededRandom(i + 2000) * 0.02,
        offset: seededRandom(i + 3000) * 5,
      });
    }

    return arr;
  }, []);

  useFrame(() => {
    lines.forEach((line) => {
      line.offset += line.speed;
      if (line.offset > 5) line.offset = 0;
    });
  });

  return (
    <>
      {lines.map((line, i) => (
        <line key={i} geometry={line.geometry}>
          <lineBasicMaterial
            color="#00ffff"
            transparent
            opacity={0.7}
          />
        </line>
      ))}

      <EffectComposer>
        <Bloom intensity={2} />
      </EffectComposer>
    </>
  );
}