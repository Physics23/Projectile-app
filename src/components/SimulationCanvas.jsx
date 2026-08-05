export default function SimulationCanvas({
  x,
  y,
  path,
}) {
  const scale = 5;

  return (
    /* =========================
       MAIN CANVAS CONTAINER
    ========================= */

    <div className="canvas">

      {/* =========================
          GROUND LINE
      ========================= */}

      <div className="ground" />

      {/* =========================
          PROJECTILE
      ========================= */}

      <div
        className="projectile"
        style={{
          bottom: `${y * scale}px`,
          left: `${x * scale}px`,
        }}
      />

      {/* =========================
          TRAJECTORY
      ========================= */}

      {path.map((point, index) => (
        <div
          key={index}
          className="trajectory-point"
          style={{
            bottom: `${
              point.y * scale
            }px`,
            left: `${
              point.x * scale
            }px`,
          }}
        />
      ))}
    </div>
  );
}