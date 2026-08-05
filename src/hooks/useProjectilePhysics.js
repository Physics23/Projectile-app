import {
  useState,
  useEffect,
} from "react";

export default function useProjectilePhysics(
  angle,
  velocity
) {
  /* =========================
     🧠 S (SIMULATION STATE)
  ========================= */

  const [t, setT] = useState(0);

  const [x, setX] = useState(0);

  const [y, setY] = useState(0);

  const [running, setRunning] =
    useState(false);

  const [path, setPath] = useState([]);

  /* =========================
     🧠 CONSTANTS
  ========================= */

  const g = 9.8;

  /* =========================
     🧠 h(S)
     TIME EVOLUTION ENGINE
  ========================= */

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setT((prevT) => {
        const newT = prevT + 0.1;

        /* =========================
           PHYSICS EQUATIONS
        ========================= */

        const rad =
          (angle * Math.PI) / 180;

        const newX =
          velocity *
          Math.cos(rad) *
          newT;

        const newY =
          velocity *
            Math.sin(rad) *
            newT -
          0.5 *
            g *
            newT *
            newT;

        const safeY =
          newY > 0 ? newY : 0;

        /* =========================
           UPDATE STATE
        ========================= */

        setX(newX);
        setY(safeY);

        setPath((prev) => [
          ...prev,
          {
            x: newX,
            y: safeY,
          },
        ]);

        /* stop simulation */

        if (newY <= 0) {
          setRunning(false);
        }

        return newT;
      });
    }, 50);

    return () =>
      clearInterval(interval);
  }, [running, angle, velocity]);

  /* =========================
     🧠 g(S,event)
  ========================= */

  function start() {
    reset();
    setRunning(true);
  }

  function reset() {
    setT(0);
    setX(0);
    setY(0);
    setPath([]);
    setRunning(false);
  }

  /* =========================
     RETURN API
  ========================= */

  return {
    t,
    x,
    y,
    running,
    path,
    start,
    reset,
  };
}