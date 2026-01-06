import React from 'react';

function StudentList({ students, onDelete }) {
  return (
    <div className="students-grid">
      {students.map((student) => (
        <div key={student.id} className="student-card glass-card">
          <div className="student-info">
            <h3>{student.name}</h3>
            <p>✉️ {student.email}</p>
          </div>
          <button
            onClick={() => onDelete(student.id)}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;