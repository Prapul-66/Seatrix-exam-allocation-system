import { useState } from "react";

function StudentForm({ students, onAdd }) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [subject, setSubject] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !roll.trim() || !subject.trim()) {
      alert("Fill all fields");
      return;
    }

    if (students.some((s) => s.roll === roll.trim())) {
      alert("Roll number already exists");
      return;
    }

    onAdd({ name: name.trim(), roll: roll.trim(), subject: subject.trim() });
    setName("");
    setRoll("");
    setSubject("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Roll number" value={roll} onChange={(e) => setRoll(e.target.value)} />
      <input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}

export default StudentForm;