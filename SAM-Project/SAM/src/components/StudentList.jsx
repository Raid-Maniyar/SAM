import StudentCard from "./StudentCard";
import "./StudentList.css";

export default function StudentList({ students, deleteStudent, toggleDetails, markStatus }) {
  if (students.length === 0) return <h3 className="empty-text">No Students Found</h3>;

  return (
  <div className="student-list">
    {students.map((student) => (
      <StudentCard
        key={student.id}
        student={student}
        deleteStudent={deleteStudent}
        toggleDetails={toggleDetails}
        markStatus={markStatus}
      />
    ))}
  </div>
);

}