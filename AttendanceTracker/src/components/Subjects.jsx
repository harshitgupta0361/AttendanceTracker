import { useState } from "react";
import TotalAttendance from "./TotalAttendance";
import Bunks from "./Bunks"


function Subject() {
  const [subjects, setSubjects] = useState([]);

  // Add a new subject
  const addSubject = () => {
    const subjectName = prompt("Enter Subject Name");

    if (!subjectName || subjectName.trim() === "") return;

    const newSubject = {
      id: Date.now(),
      name: subjectName,
      present: 0,
      total: 0,
    };

    setSubjects([...subjects, newSubject]);
  };

  // Mark Present
  const markPresent = (id) => {
    setSubjects(
      subjects.map((subject) =>
        subject.id === id
          ? {
              ...subject,
              present: subject.present + 1,
              total: subject.total + 1,
            }
          : subject
      )
    );
  };
const deleteSubject = (id) => {
  setSubjects(subjects.filter((subject) => subject.id !== id));
};


  // Mark Absent
  const markAbsent = (id) => {
    setSubjects(
      subjects.map((subject) =>
        subject.id === id
          ? {
              ...subject,
              total: subject.total + 1,
            }
          : subject
      )
    );
  };

  return (
    
    <div className="cc">
      <button className="b1" onClick={addSubject} style={{height:"40px",  fontWeight:"bolder", borderRadius:"5px"}}>New</button>
        <TotalAttendance subjects={subjects} />
        
      <div className="cc2">

      {subjects.map((subject) => {
        const percentage =
          subject.total === 0
            ? 0
            : ((subject.present / subject.total) * 100).toFixed(2);

        return (
          <div className="sub-box"
            key={subject.id}
            style={{
              width:"auto",
              border: "2px solid black",
              padding: "5px",
              marginBottom: "10px",
              borderRadius: "8px",
              gridTemplateColumns: "repeat(, minmax(280px, 3fr))",
              
            }}
          >
            <h2 style={{textAlign:"center",textDecoration:"underline"}}>{subject.name}</h2>

            <p>Present: {subject.present}</p>
            <p>Total Classes: {subject.total}</p>
            <p>Attendance: {percentage}%</p>
            
          <div className="att">
            <button className="bb1"  onClick={() => markPresent(subject.id)} style={{fontWeight:"bolder"}}>
              &#10004;
            </button>
            <button className="bb2"
              onClick={() => markAbsent(subject.id)}
              style={{ marginLeft: "10px",fontWeight:"bolder"}}
            >
              &#10008;
            </button>

            <button className="bb3"
              onClick={() => deleteSubject(subject.id)}
              style={{
                marginLeft: "10px",
                
                fontWeight:"bolder",
                color: "black",
                border: "2px solid black",
                borderRadius:"14px",
                padding: "1.9px 8px",
                cursor: "pointer",
              }}
            >
            &#x1F5D1;
            </button>
            </div>
          </div>
        );
      })}

      
      </div>

      <Bunks subjects={subjects} />
    </div>

   
  );
}
export default Subject;