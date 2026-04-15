import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import AnimatedTitleSpinner from './AnimatedTitleSpinner';

const FlowingLines = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    
    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020813); 
    scene.fog = new THREE.FogExp2(0x020813, 0.02);

    const camera = new THREE.PerspectiveCamera(60, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 25);
    camera.lookAt(0, 5, -20);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // 2. Post-Processing (Tuned to catch the bright pulses)
    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.2,  // Enough strength to make the moving pulse pop
      0.3,  // Tighter radius for a clean look
      0.4   // Thre
      // shold tuned so the bright core glows, but the faint wire does not
    );
    bloomPass.tint = new THREE.Color(0x00c3ff); 

    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // 3. Create the Flowing Lines
    const lines = [];
    const lineCount = 45;

    for (let i = 0; i < lineCount; i++) {
      // Wide spread to prevent clutter
      const xPosSpread = 80; 
      const xPos = (Math.random() - 0.5) * xPosSpread; 
      
      // Elegant, relaxed curves
      const points = [
        new THREE.Vector3(xPos, 0, 30),
        new THREE.Vector3(xPos * 0.6, 0, -10),
        new THREE.Vector3(xPos * 0.4, 35, -15)
      ];

      const curve = new THREE.CatmullRomCurve3(points);
      const curvePoints = curve.getPoints(100);
      const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);

      // --- Adding the 'progress' attribute for the shader ---
      const progressArray = new Float32Array(curvePoints.length);
      for (let j = 0; j < curvePoints.length; j++) {
        progressArray[j] = j / (curvePoints.length - 1);
      }
      geometry.setAttribute('progress', new THREE.BufferAttribute(progressArray, 1));

      // --- FINAL SHADER MATERIAL (Wire + Comet Pulse) ---
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color: { value: new THREE.Color(0x00aaff) }, 
          pulseFactor: { value: Math.random() * 1.0 + 0.5 } // Controls comet length
        },
        vertexShader: `
          attribute float progress;
          varying float vProgress;
          void main() {
            vProgress = progress;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float time;
          uniform vec3 color;
          uniform float pulseFactor;
          varying float vProgress;
          
          void main() {
            // Calculate the moving wave 
            float wave = fract(vProgress * pulseFactor - time);
            
            // Shape the wave into a sharp 'comet' (head is bright, tail fades fast)
            float pulse = pow(wave, 5.0);
            
            // The faint, permanent track
            float baseOpacity = 0.15;
            
            // Combine them: track is always visible, pulse overlays it
            float alpha = max(baseOpacity, pulse);
            
            // Make the absolute brightest part of the pulse burn white-hot
            vec3 finalColor = mix(color, vec3(1.0, 1.0, 1.0), pulse * 0.8);
            
            gl_FragColor = vec4(finalColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending, 
      });

      const line = new THREE.Line(geometry, material);
      
      // Speed of the glowing pulse
      line.userData.speed = Math.random() * 0.15 + 0.05; 
      
      lines.push(line);
      scene.add(line);
    }

    // 4. Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = performance.now() * 0.001; 

      lines.forEach((line) => {
        line.material.uniforms.time.value = elapsedTime * line.userData.speed;
      });

      composer.render();
    };

    animate();

    // 5. Handle Resize
    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      composer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <div ref={mountRef} className="absolute inset-0 z-0" />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="text-white text-6xl tracking-[0.2em] font-light uppercase opacity-90 drop-shadow-lg">
          Fort Energy
        </h1>
      </div>
      {/* <AnimatedTitleSpinner /> */}
    </div>
  );
};

export default FlowingLines;