import React, { useState, useEffect, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { TOWERS_DATA } from "./data/portfolioData";
import BattlegroundScene from "./components/BattlegroundScene";
import QuestHud from "./components/QuestHud";
import TowerModal from "./components/TowerModal";

export default function App() {
  const [visitedIds, setVisitedIds] = useState([]);
  const [nearbyTower, setNearbyTower] = useState(null);
  const [activeTower, setActiveTower] = useState(null);
  const [teleportTarget, setTeleportTarget] = useState(null);

  const handleOpenTower = useCallback((tower) => {
    if (!tower) return;
    setActiveTower(tower);
    setVisitedIds((prev) => (prev.includes(tower.id) ? prev : [...prev, tower.id]));
  }, []);

  // Keyboard shortcuts: 'E' to enter nearby tower, 'Escape' to close modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && activeTower) {
        setActiveTower(null);
      } else if (e.key.toLowerCase() === "e" && nearbyTower && !activeTower) {
        handleOpenTower(nearbyTower);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTower, nearbyTower, handleOpenTower]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", background: "#0c0a09" }}>
      {/* 3D Ghost of Tsushima Battleground World */}
      <Canvas shadows camera={{ position: [0, 4.2, 23], fov: 50 }}>
        <BattlegroundScene
          visitedIds={visitedIds}
          onOpenTower={handleOpenTower}
          onNearbyTowerChange={setNearbyTower}
          teleportTarget={teleportTarget}
          clearTeleport={() => setTeleportTarget(null)}
          isModalOpen={Boolean(activeTower)}
        />
      </Canvas>

      {/* Minimalist Quest HUD & Fast Travel */}
      <QuestHud
        visitedIds={visitedIds}
        totalTowers={TOWERS_DATA.length}
        nearbyTower={nearbyTower}
        onOpenTower={handleOpenTower}
        onTeleport={(pos) => setTeleportTarget(pos)}
      />

      {/* Tower Scroll / Tea & Art Modal */}
      <TowerModal tower={activeTower} onClose={() => setActiveTower(null)} />
    </div>
  );
}