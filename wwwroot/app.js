const apiUrl = '/api/students';

async function fetchJson(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.title || body?.message || response.statusText);
    }
    return response.status !== 204 ? response.json() : null;
}

async function loadStudents() {
    const tableBody = document.querySelector('#studentTable tbody');
    const emptyState = document.getElementById('emptyState');
    if (!tableBody) return;

    try {
        const students = await fetchJson(apiUrl);
        tableBody.innerHTML = students.map(student => `
            <tr>
                <td>${student.id}</td>
                <td>${student.firstName} ${student.lastName}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${formatDate(student.enrollmentDate)}</td>
                <td>${student.gpa.toFixed(2)}</td>
                <td>
                    <a class="action-button" href="edit.html?id=${student.id}">Edit</a>
                    <button class="action-button delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `).join('');

        emptyState.style.display = students.length ? 'none' : 'block';
    } catch (error) {
        tableBody.innerHTML = `<tr><td colspan="7">Unable to load students: ${error}</td></tr>`;
        emptyState.style.display = 'none';
    }
}

function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

async function deleteStudent(id) {
    if (!confirm('Delete this student record?')) return;
    try {
        await fetchJson(`${apiUrl}/${id}`, { method: 'DELETE' });
        await loadStudents();
    } catch (error) {
        alert(`Delete failed: ${error}`);
    }
}

async function saveStudent(event) {
    event.preventDefault();
    const message = document.getElementById('message');
    if (message) message.textContent = '';

    const id = Number(document.getElementById('studentId').value || 0);
    const student = {
        id,
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        course: document.getElementById('course').value.trim(),
        enrollmentDate: document.getElementById('enrollmentDate').value,
        gpa: Number(document.getElementById('gpa').value),
    };

    if (!student.firstName || !student.lastName || !student.email || !student.course || !student.enrollmentDate) {
        message.textContent = 'Please complete all required fields before saving.';
        return;
    }

    try {
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${apiUrl}/${id}` : apiUrl;
        await fetchJson(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });

        window.location.href = 'index.html';
    } catch (error) {
        message.textContent = `Failed to save: ${error}`;
    }
}

async function loadStudentForEdit() {
    const query = new URLSearchParams(window.location.search);
    const id = query.get('id');
    if (!id) return;
    try {
        const student = await fetchJson(`${apiUrl}/${id}`);
        document.getElementById('pageTitle').textContent = 'Edit Student';
        document.getElementById('studentId').value = student.id;
        document.getElementById('firstName').value = student.firstName;
        document.getElementById('lastName').value = student.lastName;
        document.getElementById('email').value = student.email;
        document.getElementById('course').value = student.course;
        document.getElementById('enrollmentDate').value = student.enrollmentDate.slice(0, 10);
        document.getElementById('gpa').value = student.gpa;
    } catch (error) {
        document.getElementById('message').textContent = `Unable to load student: ${error}`;
    }
}

if (document.querySelector('#studentTable')) {
    document.addEventListener('DOMContentLoaded', loadStudents);
}

if (document.getElementById('studentForm')) {
    document.addEventListener('DOMContentLoaded', loadStudentForEdit);
    document.getElementById('studentForm').addEventListener('submit', saveStudent);
}
