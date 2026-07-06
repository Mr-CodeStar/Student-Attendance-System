const API_URL = 'http://localhost:5000/api/students';
const tableBody = document.getElementById('student-table-body');

// Fetch and render students
async function fetchStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();
        renderStudents(students);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Render student rows manually via DOM manipulation
function renderStudents(students) {
    tableBody.innerHTML = '';
    students.forEach(student => {
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50';

        // Status Badge Logic
        let badgeClass = 'bg-gray-200 text-gray-700';
        if (student.status === 'Present') badgeClass = 'bg-green-100 text-green-800';
        if (student.status === 'Absent') badgeClass = 'bg-red-100 text-red-800';

        row.innerHTML = `
            <td class="p-3 font-medium text-gray-800">${student.name}</td>
            <td class="p-3 text-center">
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${badgeClass}">
                    ${student.status}
                </span>
            </td>
            <td class="p-3 text-center space-x-2">
                <button onclick="updateAttendance(${student.id}, 'Present')" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition shadow">Present</button>
                <button onclick="updateAttendance(${student.id}, 'Absent')" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition shadow">Absent</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Handle attendance updates
async function updateAttendance(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        if (response.ok) {
            fetchStudents(); // Re-fetch data to trigger complete DOM update
        }
    } catch (error) {
        console.error('Error updating status:', error);
    }
}

// Initial Load
fetchStudents();

// Handle adding a new student
document.getElementById('add-student-form').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    
    const nameInput = document.getElementById('student-name');
    const statusInput = document.getElementById('student-status');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: nameInput.value, status: statusInput.value })
        });
        
        if (response.ok) {
            nameInput.value = ''; // Clear the input field
            statusInput.value = 'Pending'; // Reset dropdown
            fetchStudents(); // Refresh the table automatically
        }
    } catch (error) {
        console.error('Error adding student:', error);
    }
});