// ==============================
// COMPANY DETAILS
// ==============================

const company = localStorage.getItem("selectedCompany");

if (!company) {
    window.location.href = "companies.html";
}

const applications =
    JSON.parse(localStorage.getItem("applications")) || [];

const companyApplications = applications.filter(function (application) {
    return application.company === company;
});

if (companyApplications.length === 0) {
    alert("Company not found!");
    window.location.href = "companies.html";
}

// ==============================
// DOM ELEMENTS
// ==============================

const companyName = document.getElementById("companyName");
const role = document.getElementById("role");
const status = document.getElementById("status");
const interviewDate = document.getElementById("interviewDate");
const totalApplications = document.getElementById("totalApplications");

const history = document.getElementById("applicationHistory");

const notes = document.getElementById("notes");
const saveNotesBtn = document.getElementById("saveNotesBtn");

// ==============================
// LOAD COMPANY DETAILS
// ==============================

function loadCompanyDetails() {

    companyName.textContent = company;
    document.title = company + " - PlacePilot";

    role.textContent = companyApplications[0].role;
    status.textContent = companyApplications[0].status;
    interviewDate.textContent = companyApplications[0].interviewDate;
    totalApplications.textContent = companyApplications.length;

    notes.value = companyApplications[0].notes || "";

}

loadCompanyDetails();

// ==============================
// LOAD APPLICATION HISTORY
// ==============================

function loadApplicationHistory() {

    history.innerHTML = "";

    companyApplications.forEach(function (application) {

        history.innerHTML += `
            <tr>
                <td>${application.role}</td>
                <td>${application.status}</td>
                <td>${application.interviewDate}</td>
            </tr>
        `;

    });

}

loadApplicationHistory();

// ==============================
// SAVE NOTES
// ==============================

saveNotesBtn.addEventListener("click", function () {

    applications.forEach(function (application) {

        if (
            application.company === company &&
            application.role === companyApplications[0].role
        ) {
            application.notes = notes.value;
        }

    });

    localStorage.setItem("applications", JSON.stringify(applications));

    alert("Notes Saved Successfully!");

});