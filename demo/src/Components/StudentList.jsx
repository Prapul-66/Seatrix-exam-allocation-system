function StudentList({ students }) {
  if (students.length === 0) {
    return <p>No students yet</p>;
  }

  return (
    <ul>
      {students.map((s) => (
        <li key={s.roll}>
          {s.roll} - {s.name} - {s.subject}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;