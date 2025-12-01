import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (name) => {
    setStudents([...students, { id: Date.now(), name, present: false, showDetails: false }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const toggleDetails = (id) => {
    setStudents(students.map((s) => s.id === id ? { ...s, showDetails: !s.showDetails } : s));
  };

  const markStatus = (id, status) => {
    setStudents(students.map((s) => s.id === id ? { ...s, present: status === "present" } : s));
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Student Activity Manager</h1>
      <div className="dashboard">
        <div>Total Students: {students.length}</div>
      </div>
      <StudentForm addStudent={addStudent} />
      <StudentList students={students} deleteStudent={deleteStudent} toggleDetails={toggleDetails} markStatus={markStatus} />
    </div>
  );
}

export default App;