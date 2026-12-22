const form = document.getElementById("studentForm");
const message = document.getElementById("message");
const studentTable = document.getElementById("studentTable");

// Load students from backend
async function loadStudents() {

    const response = await fetch("/api/students");
    const students = await response.json();

    studentTable.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        [student.id, student.name, student.email, student.course]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}


// Register student
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    const response = await fetch("/api/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const result = await response.json();

    message.textContent = result.message || result.error;

    if (response.ok) {
        form.reset();
        loadStudents();
    }
});


// Delete student
async function deleteStudent(id) {

    const response = await fetch(`/api/students/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    message.textContent = result.message || result.error;

    if (response.ok) {
        loadStudents();
    }
}


// Load records when website opens
loadStudents();