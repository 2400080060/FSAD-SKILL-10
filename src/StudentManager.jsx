import { useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: "101", name: "Ravi Kumar", course: "B.Tech CSE" },
  { id: "102", name: "Priya Sharma", course: "B.Tech ECE" },
  { id: "103", name: "Arjun Reddy", course: "B.Tech IT" },
  { id: "104", name: "Sneha Patel", course: "MCA" },
  { id: "105", name: "Kiran Singh", course: "MBA" },
];

export default function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) return;
    setStudents([...students, newStudent]);
    setNewStudent({ id: "", name: "", course: "" });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>
      <div className="form">
        <input
          type="text"
          name="id"
          placeholder="Student ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button onClick={handleAdd}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
