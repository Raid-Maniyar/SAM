import { useRef, useState } from "react";
import "./StudentForm.css";

export default function StudentForm({ addStudent }) {
  const nameRef = useRef();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = nameRef.current.value;

    if (!value.trim()) {
      setError("Student name required!");
      nameRef.current.focus();
      return;
    }

    addStudent(value);
    nameRef.current.value = "";
    nameRef.current.focus();
    setError("");
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="form-container">
        <input ref={nameRef} placeholder="Enter student name" autoFocus />
        <button type="submit">Add Student</button>
      </form>
      {error && <p className="error-text">{error}</p>}
    </>
  );
}