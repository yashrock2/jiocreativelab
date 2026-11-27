import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Html, OrbitControls } from '@react-three/drei';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { useLoader } from '@react-three/fiber';
import * as THREE from 'three';

function Model() {
  const loaded = useLoader(FBXLoader, '/models/yash-avatar.fbx');
  const group = useRef();
  const model = useMemo(() => {
    const clone = loaded.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material = child.material.clone();
          child.material.needsUpdate = true;
        }
      }
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxAxis = Math.max(size.x, size.y, size.z) || 1;
    clone.scale.setScalar(2.75 / maxAxis);
    clone.position.set(-center.x * clone.scale.x, -center.y * clone.scale.y, -center.z * clone.scale.z);
    return clone;
  }, [loaded]);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, (state.pointer.x || 0) * 0.28, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -(state.pointer.y || 0) * 0.10, 3, delta);
    }
  });

  return <group ref={group}><primitive object={model} /></group>;
}

function Loader() {
  return <Html center><div className="model-loader"><span className="loader-dot"/> Loading your 3D model</div></Html>;
}

export default function Avatar() {
  return (
    <div className="avatar-canvas">
      <Canvas camera={{ position: [0, 0.15, 5.5], fov: 34 }} shadows dpr={[1, 1.7]}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 5, 4]} intensity={2.2} castShadow />
        <pointLight position={[-3, 1, 2]} color="#1977ff" intensity={24} distance={8} />
        <pointLight position={[3, -1, -2]} color="#16c7ff" intensity={12} distance={7} />
        <Suspense fallback={<Loader />}>
          <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
            <Model />
          </Float>
          <Environment preset="city" />
          <ContactShadows position={[0, -1.8, 0]} opacity={0.45} scale={6} blur={2.8} far={4} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.8} />
      </Canvas>
      <div className="avatar-orbit orbit-one"/><div className="avatar-orbit orbit-two"/>
      <div className="avatar-caption"><span className="live-dot"/> INTERACTIVE 3D PROFILE <span>MOVE YOUR CURSOR</span></div>
    </div>
  );
}
