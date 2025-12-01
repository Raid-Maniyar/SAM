import "./StudentCard.css";

export default function StudentCard({
  student,
  deleteStudent,
  toggleDetails,
  markStatus,
}) {
  return (
    <div className="student-card">
      <div className="student-header">
        <span className="student-name">{student.name}</span>
      </div>

      <div className="button-group">
        <button
          className="btn-toggle"
          onClick={() => toggleDetails(student.id)}
        >
          Toggle Details
        </button>

        <button
          className="btn-delete"
          onClick={() => deleteStudent(student.id)}
        >
          Delete
        </button>

        <button
          className="btn-present"
          onClick={() => markStatus(student.id, "present")}
        >
          Present
        </button>

        <button
          className="btn-absent"
          onClick={() => markStatus(student.id, "absent")}
        >
          Absent
        </button>
      </div>

      {student.showDetails && (
        <div className="details-box">
          <p>
            Attendance Status:{" "}
            <span
              className={
                student.present ? "status-present" : "status-absent"
              }
            >
              {student.present ? "Present" : "Absent"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
