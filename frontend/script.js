
const API = "/api/students";

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Get and display students
async function loadStudents() {
    const response = await fetch(API);
    const students = await response.json();

    studentList.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        [student.id, student.name, student.email, student.course]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit";
        editButton.onclick = () => editStudent(student);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";
        deleteButton.onclick = () => deleteStudent(student.id);

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        studentList.appendChild(row);
    });
}

// Add student
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    const response = await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(student)
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.error);
        return;
    }

    form.reset();
    loadStudents();
});

// Edit student
async function editStudent(student) {
    const name = prompt("Enter student name:", student.name);
    if (name === null) return;

    const email = prompt("Enter email:", student.email);
    if (email === null) return;

    const course = prompt("Enter course:", student.course);
    if (course === null) return;

    const response = await fetch(`${API}/${student.id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, email, course})
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.error);
        return;
    }

    loadStudents();
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.error);
        return;
    }

    loadStudents();
}

// Load students when page opens
loadStudents();
