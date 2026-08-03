
// ==========================
// Local Storage
// ==========================

let interviews = JSON.parse(localStorage.getItem("interviews")) || [];

let editIndex = -1;
// ==========================
// Elements
// ==========================

const modal = document.getElementById("interviewModal");
const addBtn = document.getElementById("addInterviewBtn");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("interviewForm");
const tableBody = document.getElementById("interviewTableBody");

// ==========================
// Open Modal
// ==========================

addBtn.onclick = () => {
    modal.style.display = "flex";
};

// ==========================
// Close Modal
// ==========================

closeBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
};

// ==========================
// Display Interviews
// ==========================

function displayInterviews() {

    tableBody.innerHTML = "";

    interviews.forEach((interview,index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${interview.company}</td>
            <td>${interview.role}</td>
            <td>${interview.date}</td>
            <td>${interview.time}</td>
            <td>${interview.round}</td>
            <td>
                <span class="status upcoming">${interview.status}</span>
            </td>
            <td>
                <button class="edit-btn" onclick="editInterview(${index})">
                    Edit
                </button>
                <button class="delete-btn" onclick="deleteInterview(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

}
function deleteInterview(index) {

    if (confirm("Are you sure you want to delete this interview?")) {

        interviews.splice(index, 1);

        localStorage.setItem(
            "interviews",
            JSON.stringify(interviews)
        );

        displayInterviews();

    }

}
function editInterview(index) {

    editIndex = index;

    const interview = interviews[index];

    document.getElementById("company").value = interview.company;
    document.getElementById("role").value = interview.role;
    document.getElementById("date").value = interview.date;
    document.getElementById("time").value = interview.time;
    document.getElementById("round").value = interview.round;
    document.getElementById("status").value = interview.status;

    modal.style.display = "flex";

}

// ==========================
// Save Interview
// ==========================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const company = document.getElementById("company").value.trim();
    const role = document.getElementById("role").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const round = document.getElementById("round").value;
    const status = document.getElementById("status").value;

    const interview = {
        company,
        role,
        date,
        time,
        round,
        status
    };

    if (editIndex === -1) {

        interviews.push(interview);

    } else {

        interviews[editIndex] = interview;

        editIndex = -1;

    }

    localStorage.setItem("interviews", JSON.stringify(interviews));

    displayInterviews();

    form.reset();

    modal.style.display = "none";

});

// ==========================
// Load Saved Interviews
// ==========================

displayInterviews();