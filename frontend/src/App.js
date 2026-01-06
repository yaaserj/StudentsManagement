import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/students`);
      setStudents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching students:', error);
      setLoading(false);
    }
  };

  const addStudent = async (student) => {
    try {
      const response = await axios.post(`${API_URL}/students`, student);
      setStudents([...students, response.data]);
    } catch (error) {
      alert('Error adding student. Check console.');
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/students/${id}`);
      setStudents(students.filter(s => s.id !== id));
    } catch (error) {
      alert('Error deleting student.');
    }
  };

  return (
    <div className="app-container">
      <div className="background-gradient"></div>
      <div className="content">
        <header className="header">
          <h1>Student Management System</h1>
          <p>Manage your students</p>
        </header>

        <AddStudent onAdd={addStudent} />

        {loading ? (
          <p className="loading">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="empty-state">No students yet. Add one above!</p>
        ) : (
          <StudentList students={students} onDelete={deleteStudent} />
        )}
      </div>
    </div>
  );
}

export default App;