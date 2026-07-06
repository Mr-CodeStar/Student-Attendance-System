import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api/students';

export default function AttendanceApp() {
  const [students, setStudents] = useState([]);
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState('Pending');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName, status: newStatus }),
      });
      
      if (response.ok) {
        const newStudent = await response.json();
        setStudents([...students, newStudent]);
        setNewName('');
        setNewStatus('Pending');
      }
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const updateAttendance = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        setStudents(prevStudents =>
          prevStudents.map(student =>
            student.id === id ? { ...student, status } : student
          )
        );
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md mt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Student Attendance (React.js)</h1>
      
      <form onSubmit={handleAddStudent} className="mb-6 flex flex-col sm:flex-row gap-4 bg-gray-50 p-4 rounded-lg border">
        <input 
          type="text" 
          placeholder="Enter student name" 
          value={newName} 
          onChange={(e) => setNewName(e.target.value)}
          required 
          className="flex-1 border p-2 rounded focus:outline-blue-500"
        />
        <select 
          value={newStatus} 
          onChange={(e) => setNewStatus(e.target.value)}
          className="border p-2 rounded focus:outline-blue-500 bg-white"
        >
          <option value="Pending">Pending</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded shadow transition">
          Add Student
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left text-gray-700">
              <th className="p-3">Student Name</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{student.name}</td>
                <td className="p-3 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    student.status === 'Present' ? 'bg-green-100 text-green-800' :
                    student.status === 'Absent' ? 'bg-red-100 text-red-800' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="p-3 text-center space-x-2">
                  <button 
                    onClick={() => updateAttendance(student.id, 'Present')} 
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition shadow"
                  >
                    Present
                  </button>
                  <button 
                    onClick={() => updateAttendance(student.id, 'Absent')} 
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition shadow"
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}