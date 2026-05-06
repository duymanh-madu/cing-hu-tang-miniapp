import { useState } from "react";

export default function Game() {
  const [point, setPoint] = useState(0);

  return (
    <div>
      <h2>🎮 Game nhận quà</h2>
      <p>Điểm: {point}</p>

      <button onClick={() => setPoint(point + 10)}>
        Bấm nhận điểm
      </button>
    </div>
  );
}