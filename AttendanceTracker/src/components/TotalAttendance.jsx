function TotalAttendance({ subjects }) {
  const totalPresent = subjects.reduce(
    (sum, subject) => sum + subject.present,
    0
  );

  const totalLectures = subjects.reduce(
    (sum, subject) => sum + subject.total,
    0
  );

  const totalAbsent = totalLectures - totalPresent;

  const percentage =
    totalLectures === 0
      ? 0
      : ((totalPresent / totalLectures) * 100).toFixed(2);

  return (
    <div className="total">
      <h2>Total Attendance</h2>
      <div className="f">
      <div className="f1">
      <p>
        <strong>Present:</strong> {totalPresent}
      </p>

      <p>
        <strong>Absent:</strong> {totalAbsent}
      </p>
      </div>
      <div className="f2">
      <p>
        <strong>Total Lectures:</strong> {totalLectures}
      </p>

      <p>
        <strong>Attendance:</strong> {percentage}%
      </p>
      </div>
      </div>
    </div>
  );
}

export default TotalAttendance;