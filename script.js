const API_URL = "http://localhost:8080/students";

loadStudents();

// Load all students
function loadStudents() {

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            let rows = "";

            data.forEach(student => {

                rows += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.phone}</td>

                    <td>
                        <button class="edit-btn"
                            onclick="editStudent(
                            ${student.id},
                            '${student.name}',
                            '${student.email}',
                            '${student.phone}'
                            )">
                            Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteStudent(${student.id})">
                            Delete
                        </button>
                    </td>
                </tr>
                `;
            });

            document.getElementById("studentTable").innerHTML = rows;
        });
}

// Add or Update
function saveStudent() {

    const id = document.getElementById("studentId").value;

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    if (id === "") {

        fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(() => {
            clearForm();
            loadStudents();
        });

    } else {

        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(() => {
            clearForm();
            loadStudents();
        });
    }
}

// Delete student
function deleteStudent(id) {

    if (!confirm("Delete this student?")) {
        return;
    }

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => loadStudents());
}

// Fill form for editing
function editStudent(id, name, email, phone) {

    document.getElementById("studentId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("phone").value = phone;
}

// Search student
function searchStudent() {

    const name = document.getElementById("searchName").value;

    fetch(`${API_URL}/search?name=${name}`)
        .then(response => response.json())
        .then(data => {

            let rows = "";

            data.forEach(student => {

                rows += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.phone}</td>
                    <td>-</td>
                </tr>
                `;
            });

            document.getElementById("studentTable").innerHTML = rows;
        });
}

// Clear form
function clearForm() {

    document.getElementById("studentId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}