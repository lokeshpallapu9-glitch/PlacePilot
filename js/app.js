const goalCount = document.getElementById("goalCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const chartCanvas = document.getElementById("statusChart");

const searchInput = document.getElementById("searchInput");

const totalApplications = document.getElementById("totalApplications");
const companiesApplied = document.getElementById("companiesApplied");
const interviewCount = document.getElementById("interviewCount");
const offerCount = document.getElementById("offerCount");

const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const modal = document.getElementById("applicationModal");
const form = document.getElementById("applicationForm");
const saveBtn = document.getElementById("saveBtn");

const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");
const dateInput = document.getElementById("date");

const tableBody = document.getElementById("applicationTableBody");
/* ===========================
   GLOBAL VARIABLES
=========================== */

let applications = [];
let editingId = null;
let currentFilter = "All";
let currentSearch = "";
let statusChart;

function closeModal() {

    editingId = null;
    form.reset();
    modal.style.display = "none";

}

addBtn.addEventListener("click", function () {
    modal.style.display = "flex";
});

cancelBtn.addEventListener("click", function () {

    closeModal();

});


saveBtn.addEventListener("click", function (event) {

    event.preventDefault();

    const company = companyInput.value.trim();
    const role = roleInput.value.trim();
    const status = statusInput.value;
    const date = dateInput.value;

    // Validation
    if (company === "" || role === "" || date === "") {
        alert("Please fill all fields.");
        return;
    }

    // ===========================
    // EDIT APPLICATION
    // ===========================

    if (editingId !== null) {

        const application = applications.find(function (app) {
            return app.id === editingId;
        });

        application.company = company;
        application.role = role;
        application.status = status;
        application.date = date;

        editingId = null;

    }

    // ===========================
    // ADD APPLICATION
    // ===========================

    else {

        const application = {

            id: Date.now(),
            company: company,
            role: role,
            status: status,
            date: date

        };

        applications.push(application);

    }

    // ===========================
    // SAVE & REFRESH UI
    // ===========================

    saveToLocalStorage();
    applyFilters();
    updateDashboard();
    updateGoalProgress();
    updateChart();

    closeModal();

});
document.addEventListener("click", function (event) {

    if (!event.target.classList.contains("editBtn")) {
        return;
    }

    const row = event.target.closest("tr");
    editingId = Number(row.dataset.id);

    const application = applications.find(function(app) {
        return app.id === editingId;
    });

    companyInput.value = application.company;
    roleInput.value = application.role;
    statusInput.value = application.status;
    dateInput.value = application.date;

    modal.style.display = "flex";

});
loadApplications();
updateDashboard();
updateGoalProgress();
updateChart();

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("deleteBtn")) {

        const confirmDelete = confirm("Are you sure you want to delete this application?");

        if (!confirmDelete) {
            return;
        }

        const row = event.target.closest("tr");
        const applicationId = Number(row.dataset.id);

        applications = applications.filter(function(application){
            return application.id !== applicationId;
        });

        saveToLocalStorage();
        applyFilters();
        updateDashboard();
        updateGoalProgress();
        updateChart();

    }

});
/* Dashboard Update Function */
function updateDashboard() {

    let total = applications.length;
    let companies = applications.length;
    let interviews = 0;
    let offers = 0;

    applications.forEach(function(application) {

        if (application.status === "Interview") {
            interviews++;
        }

        if (application.status === "Selected") {
            offers++;
        }

    });

    totalApplications.textContent = total;
    companiesApplied.textContent = companies;
    interviewCount.textContent = interviews;
    offerCount.textContent = offers;

}
function updateGoalProgress(){

    const goal = 50;

    const completed = applications.length;

    const percentage = Math.min((completed / goal) * 100,100);

    goalCount.textContent = completed;

    progressFill.style.width = percentage + "%";

    progressText.textContent = Math.round(percentage) + "% Completed";

}
/* Chart Update Function */
function updateChart() {

    let applied = 0;
    let interview = 0;
    let selected = 0;
    let rejected = 0;

    applications.forEach(function(application) {

        if (application.status === "Applied") {
            applied++;
        }

        else if (application.status === "Interview") {
            interview++;
        }

        else if (application.status === "Selected") {
            selected++;
        }

        else if (application.status === "Rejected") {
            rejected++;
        }

    });

    if (statusChart) {
        statusChart.destroy();
    }

    statusChart = new Chart(chartCanvas, {

        type: "bar",

        data: {

            labels: [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ],

            datasets: [{

                data: [
                    applied,
                    interview,
                    selected,
                    rejected
                ]

            }]

        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            scales: {

                y: {

                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }

                }

            },

            plugins: {

                legend: {

                    display: false

                },

                title: {

                    display: true,
                    text: "Application Status Distribution"

                }

            }

        }

    });

}


/* Local Storage Handling */

function saveToLocalStorage(){
    localStorage.setItem("applications",JSON.stringify(applications));
}
 /*load applications from local storage */
function loadApplications() {

    const savedApplications = localStorage.getItem("applications");

    if (savedApplications) {

        applications = JSON.parse(savedApplications);

    } else {

        applications = [
            {
                id: 1,
                company: "Cognizant",
                role: "Programmer Analyst Trainee",
                status: "Applied",
                date: "12 Jul 2026"
            },
            {
                id: 2,
                company: "Infosys",
                role: "System Engineer",
                status: "Applied",
                date: "20 Jul 2026"
            },
            {
                id: 3,
                company: "TCS",
                role: "Ninja",
                status: "Interview",
                date: "18 Jul 2026"
            },
            {
                id: 4,
                company: "Accenture",
                role: "ASE",
                status: "Selected",
                date: "15 Jul 2026"
            },
            {
                id: 5,
                company: "Wipro",
                role: "System Engineer",
                status: "Rejected",
                date: "10 Jul 2026"
            }
        ];
            saveToLocalStorage();
        }
        applyFilters();
    }

    


function renderApplications(applicationList) {

    tableBody.innerHTML = "";

    applicationList.forEach(function(application){

        let statusClass = application.status.toLowerCase();

        const newRow = document.createElement("tr");
        newRow.dataset.id = application.id;

        newRow.innerHTML = `
            <td>${application.company}</td>
            <td>${application.role}</td>
            <td><span class="status ${statusClass}">${application.status}</span></td>
            <td>${application.date}</td>
            <td>
                <button class="editBtn">✏️ Edit</button>
                <button class="deleteBtn">🗑 Delete</button>
            </td>
        `;

        tableBody.appendChild(newRow);

    });

}
function applyFilters() {

    let filteredApplications = applications;

    // Search
    if (currentSearch !== "") {

        filteredApplications = filteredApplications.filter(function(application) {

            return (
                application.company.toLowerCase().includes(currentSearch) ||
                application.role.toLowerCase().includes(currentSearch)
            );

        });

    }

    // Status Filter
    if (currentFilter !== "All") {

        filteredApplications = filteredApplications.filter(function(application) {

            return application.status === currentFilter;

        });

    }

    renderApplications(filteredApplications);

}

searchInput.addEventListener("input", function () {

    currentSearch = searchInput.value.toLowerCase().trim();

    applyFilters();

});

const filterButtons = document.querySelectorAll(".filterBtn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.status;

        applyFilters();

    });

});