import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float, Sparkles, Sky, Cloud } from "@react-three/drei";
import * as THREE from "three";
import { TOWERS_DATA } from "../data/portfolioData";
import PlayerController from "./PlayerController";

// Falling Red Maple Leaves Component
function FallingMapleLeaves({ count = 180 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 36,
      y: Math.random() * 14 + 1,
      z: (Math.random() - 0.5) * 42,
      speedY: 0.5 + Math.random() * 1.0,
      swaySpeed: 1 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      scale: 0.08 + Math.random() * 0.09
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    particles.forEach((p, i) => {
      p.y -= p.speedY * 0.025;
      if (p.y < 0.1) p.y = 14;

      const x = p.x + Math.sin(t * p.swaySpeed + p.phase) * 0.9;
      const z = p.z + Math.cos(t * p.swaySpeed * 0.8 + p.phase) * 0.6;

      dummy.position.set(x, p.y, z);
      dummy.rotation.set(t + p.phase, t * 1.2, p.phase);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <planeGeometry args={[1.4, 1.4]} />
      <meshBasicMaterial color="#dc2626" side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

// 3D Red Maple Tree (Ghost of Tsushima Vibe)
function MapleTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.35, 3.6, 8]} />
        <meshStandardMaterial color="#44403c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.1, 0]} castShadow>
        <dodecahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial color="#dc2626" roughness={0.75} />
      </mesh>
      <mesh position={[1.1, 3.5, 0.5]} castShadow>
        <dodecahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#ef4444" roughness={0.75} />
      </mesh>
      <mesh position={[-1.0, 3.6, -0.4]} castShadow>
        <dodecahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.75} />
      </mesh>
    </group>
  );
}

// 3D Tall Grass Field
function GrassField({ count = 1100 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const blades = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 34;
      const z = (Math.random() - 0.5) * 38;
      if (Math.abs(x) < 2.1) continue;
      arr.push({
        x,
        z,
        height: 0.45 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    blades.forEach((b, i) => {
      dummy.position.set(b.x, b.height / 2, b.z);
      dummy.rotation.set(
        Math.sin(t * 1.8 + b.phase) * 0.18,
        b.phase,
        Math.cos(t * 1.5 + b.phase) * 0.15
      );
      dummy.scale.set(1, b.height, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, blades.length]}>
      <coneGeometry args={[0.06, 1, 3]} />
      <meshStandardMaterial color="#84cc16" roughness={0.7} />
    </instancedMesh>
  );
}

// Japanese Pagoda Watchtower Component
function PagodaTower({ tower, isVisited, onSelect }) {
  return (
    <group
      position={tower.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(tower);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      {/* Stone Base */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.8, 3.2]} />
        <meshStandardMaterial color="#78716c" roughness={0.8} />
      </mesh>

      {/* Main Wooden Tower Structure */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <boxGeometry args={[2.3, 2.8, 2.3]} />
        <meshStandardMaterial color="#44403c" roughness={0.65} />
      </mesh>

      {/* Glowing Accent Trim */}
      <mesh position={[0, 2.2, 0]}>
        <boxGeometry args={[2.38, 0.25, 2.38]} />
        <meshStandardMaterial
          color={tower.accentColor}
          emissive={tower.accentColor}
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Lower Pagoda Roof */}
      <mesh position={[0, 3.8, 0]} castShadow>
        <coneGeometry args={[2.5, 1.0, 4]} />
        <meshStandardMaterial color={tower.roofColor} roughness={0.5} />
      </mesh>

      {/* Upper Tier & Spire */}
      <mesh position={[0, 4.6, 0]} castShadow>
        <boxGeometry args={[1.3, 1.0, 1.3]} />
        <meshStandardMaterial color="#292524" />
      </mesh>
      <mesh position={[0, 5.4, 0]} castShadow>
        <coneGeometry args={[1.6, 0.9, 4]} />
        <meshStandardMaterial color={tower.roofColor} />
      </mesh>

      {/* Ground Interaction Ring */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.85, 32]} />
        <meshBasicMaterial
          color={isVisited ? "#16a34a" : tower.accentColor}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating Tower Name Label */}
      <Float speed={2} floatIntensity={0.25}>
        <Text
          position={[0, 6.5, 0]}
          fontSize={0.42}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.045}
          outlineColor="#1c1917"
        >
          {tower.name}
        </Text>
        <Text
          position={[0, 6.02, 0]}
          fontSize={0.25}
          color="#fef08a"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.035}
          outlineColor="#1c1917"
        >
          {isVisited ? "✓ DISCOVERED" : tower.subtitle}
        </Text>
      </Float>
    </group>
  );
}

export default function BattlegroundScene({
  visitedIds,
  onOpenTower,
  onNearbyTowerChange,
  teleportTarget,
  clearTeleport,
  isModalOpen
}) {
  const playerPosRef = useRef(new THREE.Vector3(0, 0, 16));

  return (
    <>
      {/* 3D Sky System with Sun & Floating Clouds */}
      <Sky
        distance={450000}
        sunPosition={[15, 18, -25]}
        inclination={0.52}
        azimuth={0.25}
        turbidity={6}
        rayleigh={1.5}
      />
      <fog attach="fog" args={["#dbeafe", 28, 75]} />

      {/* Fluffy White Clouds in the Sky */}
      <Cloud position={[-14, 15, -22]} speed={0.2} opacity={0.75} width={10} depth={2} />
      <Cloud position={[14, 17, -26]} speed={0.25} opacity={0.8} width={12} depth={2.5} />
      <Cloud position={[0, 19, -32]} speed={0.15} opacity={0.7} width={14} depth={3} />

      {/* Bright Daylight Illumination */}
      <hemisphereLight args={["#bae6fd", "#4d7c0f", 1.15]} />
      <directionalLight
        position={[18, 28, 16]}
        intensity={2.2}
        color="#fffbeb"
        castShadow
      />

      {/* Lush Green Ground Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.85} />
      </mesh>

      {/* Central Warm Dirt Path */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.6, 38]} />
        <meshStandardMaterial color="#a88b6c" roughness={0.85} />
      </mesh>

      {/* Crimson Maple Petal Arena Carpet */}
      <mesh position={[0, 0.03, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.2, 32]} />
        <meshStandardMaterial color="#dc2626" roughness={0.8} />
      </mesh>

      {/* Swaying 3D Grass */}
      <GrassField count={1100} />

      {/* Red Maple Trees around the Battleground */}
      <MapleTree position={[-12, 0, 11]} scale={1.1} />
      <MapleTree position={[-13, 0, -3]} scale={1.25} />
      <MapleTree position={[-11, 0, -16]} scale={1.0} />
      <MapleTree position={[13, 0, -4]} scale={1.2} />
      <MapleTree position={[12, 0, -16]} scale={1.1} />
      <MapleTree position={[13, 0, 8]} scale={0.95} />

      {/* Torii Gate: "ENTER THE BATTLEGROUND" */}
      <group position={[0, 0, 18.2]}>
        <mesh position={[-2.3, 2.1, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 4.2, 12]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        <mesh position={[2.3, 2.1, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 4.2, 12]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        <mesh position={[0, 4.0, 0]} castShadow>
          <boxGeometry args={[6.2, 0.42, 0.5]} />
          <meshStandardMaterial color="#1c1917" />
        </mesh>
        <mesh position={[0, 3.3, 0]} castShadow>
          <boxGeometry args={[5.2, 0.22, 0.35]} />
          <meshStandardMaterial color="#b91c1c" />
        </mesh>
        <Text
          position={[0, 4.02, 0.28]}
          fontSize={0.28}
          color="#fbbf24"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.025}
          outlineColor="#000"
        >
          ENTER THE  TAHSIN'S EMPIRE
        </Text>
      </group>

      {/* Render All 5 Towers */}
      {TOWERS_DATA.map((tower) => (
        <PagodaTower
          key={tower.id}
          tower={tower}
          isVisited={visitedIds.includes(tower.id)}
          onSelect={onOpenTower}
        />
      ))}

      {/* Falling Maple Leaves & Golden Sunbeams */}
      <FallingMapleLeaves count={180} />
      <Sparkles count={70} scale={32} size={2.2} speed={0.35} color="#fef08a" />

      {/* Third-Person Player Controller */}
      <PlayerController
        playerPosRef={playerPosRef}
        teleportTarget={teleportTarget}
        clearTeleport={clearTeleport}
        onNearbyTowerChange={onNearbyTowerChange}
        isModalOpen={isModalOpen}
      />
    </>
  );
}