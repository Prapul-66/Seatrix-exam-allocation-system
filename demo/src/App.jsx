import { useState } from "react";
import StudentForm from "./Components/StudentForm";
import StudentList from "./Components/StudentList";
import "./App.css";


function App() {
  const [students, setStudents] = useState([]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  return (
    <div>
      <h1>Exam Seating Planner</h1>
      <StudentForm students={students} onAdd={addStudent} />
      <StudentList students={students} />
    </div>
  );
}

export default App;