import { useState } from "react";

function Bunks({ subjects }) {
  const [target, setTarget] = useState(75);

  const totalPresent = subjects.reduce((sum, s) => sum + s.present, 0);
  const totalLectures = subjects.reduce((sum, s) => sum + s.total, 0);

  const overallBunks = Math.max(
    0,
    Math.floor((totalPresent * 100) / target - totalLectures)
  );

  
  return (
    
    <div className="bunks-card">
        <br />
        <hr />
    <div className="bunk">
      <h2>Bunk Calculator</h2>
        <div className="bunk2">
      <p>Aimed Attendance: <strong>{target}%</strong></p>

      <input
        type="range"
        min="50"
        max="100"
        value={target}
        onChange={(e) => setTarget(Number(e.target.value))}
      />

      

      <h3>Total Bunks Available: {overallBunks}</h3>

      </div>
      </div>
<hr />
      {subjects.map((subject) => {
        const bunks = Math.max(
          0,
          Math.floor((subject.present * 100) / target - subject.total)
        );

        if (bunks === 0) return null;
      })}
      
    </div>
  );
}

export default Bunks;