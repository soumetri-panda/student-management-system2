import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    course: "",
  });

  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (
      student.name === "" ||
      student.roll === "" ||
      student.course === ""
    ) {
      return;
    }

    setStudents([...students, student]);

    setStudent({
      name: "",
      roll: "",
      course: "",
    });
  };

  const deleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1> Student Management System</h1>

      <div className="counter">
        Total Students: {students.length}
      </div>

      <form onSubmit={addStudent}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="roll"
          placeholder="Roll Number"
          value={student.roll}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
        />

        <button type="submit">
          Add Student
        </button>
      </form>

      <input
        className="search"
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.course}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteStudent(index)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;