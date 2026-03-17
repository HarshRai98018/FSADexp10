import { useEffect, useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: 1, name: "Asha", course: "B.Tech CSE" },
  { id: 2, name: "Ravi", course: "B.Sc Maths" },
  { id: 3, name: "Meena", course: "BCA" },
  { id: 4, name: "Suresh", course: "B.Com" },
  { id: 5, name: "Divya", course: "BA English" },
];

const emptyStudent = { id: "", name: "", course: "" };
const API_URL = "http://localhost:8082/api/students";

function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState(emptyStudent);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Unable to fetch students");
      }

      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setStudents(data);
      }
    } catch (error) {
      setMessage("Backend not running. Local state mode is active.");
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = async () => {
    const studentToAdd = {
      id: Number(newStudent.id),
      name: newStudent.name.trim(),
      course: newStudent.course.trim(),
    };

    if (!studentToAdd.id || !studentToAdd.name || !studentToAdd.course) {
      setMessage("Please enter id, name, and course.");
      return;
    }

    if (students.some((student) => Number(student.id) === studentToAdd.id)) {
      setMessage("This id already exists.");
      return;
    }

    setStudents((prev) => [...prev, studentToAdd]);
    setNewStudent(emptyStudent);
    setMessage("Student added successfully.");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentToAdd),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setMessage(errorData.message || "Added in UI, but not saved in DB.");
      }
    } catch (error) {
      setMessage("Added in UI. Start backend to save in MySQL.");
    }
  };

  const handleDeleteStudent = async (id) => {
    setStudents((prev) => prev.filter((student) => Number(student.id) !== Number(id)));
    setMessage("Student deleted successfully.");

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setMessage(errorData.message || "Deleted in UI, but DB delete failed.");
      }
    } catch (error) {
      setMessage("Deleted in UI. Start backend to sync MySQL deletes.");
    }
  };

  return (
    <div className="student-manager">
      <h1>Student Manager</h1>

      <div className="form-grid">
        <input
          type="number"
          name="id"
          placeholder="Enter Id"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button onClick={handleAddStudent}>Add Student</button>
      </div>

      {message && <p className="status-message">{message}</p>}

      {students.length === 0 ? (
        <p className="empty-text">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDeleteStudent(student.id)}>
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

export default StudentManager;
