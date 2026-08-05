import { useState } from "react";

import Controls from "./components/Controls";
import StatsPanel from "./components/StatsPanel";
import SimulationCanvas from "./components/SimulationCanvas";

import useProjectilePhysics from "./hooks/useProjectilePhysics";

import "./App.css";

export default function App() {
  /* =========================
     🧠 S (INPUT STATE)
  ========================= */

  const [angle, setAngle] = useState(45);

  const [velocity, setVelocity] =
    useState(25);

  /* =========================
     🧠 PHYSICS SYSTEM
  ========================= */

  const physics =
    useProjectilePhysics(
      angle,
      velocity
    );

  /* =========================
     🧠 f(S) → UI
  ========================= */

  return (
    <div className="container">
      <h1>Projectile Simulator</h1>

      <Controls
        angle={angle}
        velocity={velocity}
        setAngle={setAngle}
        setVelocity={setVelocity}
        onStart={physics.start}
        onReset={physics.reset}
        running={physics.running}
      />

      <StatsPanel
        t={physics.t}
        x={physics.x}
        y={physics.y}
      />

      <SimulationCanvas
        x={physics.x}
        y={physics.y}
        path={physics.path}
      />
    </div>
  );
}