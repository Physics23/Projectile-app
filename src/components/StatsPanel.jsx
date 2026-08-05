export default function StatsPanel({ t, x, y }) {
  return (
    /* =========================
       STATS CONTAINER
    ========================= */

    <div className="stats">

      {/* =========================
          TIME
      ========================= */}

      <div className="stat-card">
        <h3>Time</h3>
        <p>{t.toFixed(1)} s</p>
      </div>

      {/* =========================
          X POSITION
      ========================= */}

      <div className="stat-card">
        <h3>X Position</h3>
        <p>{x.toFixed(2)} m</p>
      </div>

      {/* =========================
          Y POSITION
      ========================= */}

      <div className="stat-card">
        <h3>Y Position</h3>
        <p>{y.toFixed(2)} m</p>
      </div>

    </div>
  );
}