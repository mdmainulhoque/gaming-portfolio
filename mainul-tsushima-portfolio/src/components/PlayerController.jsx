import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TOWERS_DATA } from "../data/portfolioData";

export default function PlayerController({
  playerPosRef,
  teleportTarget,
  clearTeleport,
  onNearbyTowerChange,
  isModalOpen
}) {
  const groupRef = useRef();
  const keys = useRef({});
  const { camera, gl } = useThree();
  const currentNearby = useRef(null);

  // Camera Orbit Angles (Mouse Drag Look-around)
  const yaw = useRef(0);        // Left-Right angle
  const pitch = useRef(0.32);   // Up-Down angle
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    const domElement = gl.domElement;

    const handleMouseDown = (e) => {
      if (isModalOpen) return;
      isDragging.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current || isModalOpen) return;
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      lastMouse.current = { x: e.clientX, y: e.clientY };

      yaw.current -= dx * 0.0065;
      pitch.current = THREE.MathUtils.clamp(pitch.current + dy * 0.005, 0.08, 1.15);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    domElement.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      domElement.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [gl, isModalOpen]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Handle Fast Travel / Teleport
    if (teleportTarget) {
      playerPosRef.current.set(teleportTarget[0], 0, teleportTarget[2]);
      groupRef.current.position.copy(playerPosRef.current);
      yaw.current = 0;
      clearTeleport();
    }

    if (!isModalOpen) {
      const speed = 7.5 * delta;
      let forwardInput = 0;
      let rightInput = 0;

      if (keys.current["w"] || keys.current["arrowup"]) forwardInput += 1;
      if (keys.current["s"] || keys.current["arrowdown"]) forwardInput -= 1;
      if (keys.current["d"] || keys.current["arrowright"]) rightInput += 1;
      if (keys.current["a"] || keys.current["arrowleft"]) rightInput -= 1;

      if (forwardInput !== 0 || rightInput !== 0) {
        // Move relative to where the camera is looking!
        const forwardDir = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current));
        const rightDir = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current));

        const moveDir = new THREE.Vector3()
          .addScaledVector(forwardDir, forwardInput)
          .addScaledVector(rightDir, rightInput)
          .normalize();

        const nextX = THREE.MathUtils.clamp(playerPosRef.current.x + moveDir.x * speed, -14, 14);
        const nextZ = THREE.MathUtils.clamp(playerPosRef.current.z + moveDir.z * speed, -18, 19);

        playerPosRef.current.set(nextX, 0, nextZ);
        groupRef.current.position.copy(playerPosRef.current);

        // Smoothly rotate character toward walking direction
        const targetAngle = Math.atan2(moveDir.x, moveDir.z);
        let diff = targetAngle - groupRef.current.rotation.y;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        groupRef.current.rotation.y += diff * 0.18;

        // Walking bob animation
        groupRef.current.position.y = Math.abs(Math.sin(state.clock.elapsedTime * 11)) * 0.12;
      } else {
        groupRef.current.position.y = 0;
      }
    }

    // Orbit Third-Person Camera around Player
    const camDistance = 7.8;
    const camOffsetX = Math.sin(yaw.current) * Math.cos(pitch.current) * camDistance;
    const camOffsetY = Math.sin(pitch.current) * camDistance + 1.4;
    const camOffsetZ = Math.cos(yaw.current) * Math.cos(pitch.current) * camDistance;

    const desiredCamPos = new THREE.Vector3(
      playerPosRef.current.x + camOffsetX,
      camOffsetY,
      playerPosRef.current.z + camOffsetZ
    );

    camera.position.lerp(desiredCamPos, 0.15);
    camera.lookAt(
      playerPosRef.current.x,
      1.8,
      playerPosRef.current.z
    );

    // Check Proximity to any Tower
    let foundTower = null;
    for (const tower of TOWERS_DATA) {
      const dist = Math.hypot(
        playerPosRef.current.x - tower.position[0],
        playerPosRef.current.z - tower.position[2]
      );
      if (dist < 4.2) {
        foundTower = tower;
        break;
      }
    }

    if (foundTower?.id !== currentNearby.current?.id) {
      currentNearby.current = foundTower;
      onNearbyTowerChange(foundTower);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 16]}>
      {/* Samurai Hakama / Robe Body */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.52, 1.3, 12]} />
        <meshStandardMaterial color="#1c1917" roughness={0.8} />
      </mesh>
      {/* Crimson Sash / Obi */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.36, 0.38, 0.18, 12]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.78, 0]} castShadow>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshStandardMaterial color="#fed7aa" />
      </mesh>
      {/* Samurai Straw Hat (Kasa) */}
      <mesh position={[0, 1.98, 0]} castShadow>
        <coneGeometry args={[0.58, 0.25, 16]} />
        <meshStandardMaterial color="#d97706" roughness={0.9} />
      </mesh>
      {/* Katana Sword on Back */}
      <mesh position={[0.25, 1.15, -0.28]} rotation={[0.3, 0, -0.45]}>
        <boxGeometry args={[0.06, 1.45, 0.08]} />
        <meshStandardMaterial color="#09090b" metalness={0.6} />
      </mesh>
    </group>
  );
}