export default function Controls({
  angle,
  velocity,
  setAngle,
  setVelocity,
  onStart,
  onReset,
  running,
}) {
  return (
    /* =========================
       MAIN CONTROLS CONTAINER
    ========================= */

    <div className="controls">

      {/* =========================
          ANGLE CONTROL
      ========================= */}

      <div className="control-group">

        <label>
          Angle: {angle}°
        </label>

        <input
          type="range"
          min="0"
          max="90"
          value={angle}
          onChange={(e) =>
            setAngle(
              Number(e.target.value)
            )
          }
        />
      </div>

      {/* =========================
          VELOCITY CONTROL
      ========================= */}

      <div className="control-group">

        <label>
          Velocity: {velocity}
        </label>

        <input
          type="range"
          min="5"
          max="60"
          value={velocity}
          onChange={(e) =>
            setVelocity(
              Number(e.target.value)
            )
          }
        />
      </div>

      {/* =========================
          BUTTON CONTAINER
      ========================= */}

      <div className="button-group">

        <button
          onClick={onStart}
          disabled={running}
        >
          Start
        </button>

        <button onClick={onReset}>
          Reset
        </button>

      </div>
    </div>
  );
}