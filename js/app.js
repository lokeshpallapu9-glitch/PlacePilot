if (localStorage.getItem("isLoggedIn") !== "true") {

    window.location.href = "index.html";

}
const upcomingCompany = document.getElementById("upcomingCompany");
const upcomingRole = document.getElementById("upcomingRole");
const upcomingDate = document.getElementById("upcomingDate");
const daysLeft = document.getElementById("daysLeft");

const toast = document.getElementById("toast");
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
const interviewDateInput = document.getElementById("interviewDate");

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";

});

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

    console.log("closeModal called");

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
    const interviewDate = interviewDateInput.value;
    const isEditing = editingId !== null;

    // Validation
    if (company === "" || role === "" || interviewDate === "") {
        showToast("⚠ Please fill all fields");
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
        application.interviewDate = interviewDate;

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
            date: interviewDate,
            interviewDate: interviewDate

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
    updateUpcomingInterview();

    if (isEditing) {
        showToast("✏️ Application Updated");
    } else {
        showToast("✅ Application Added");
    }

    console.log("Before close");

    closeModal();

    console.log("After close");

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
    interviewDateInput.value = application.interviewDate;

    modal.style.display = "flex";

});
loadApplications();
updateDashboard();
updateGoalProgress();
updateChart();
updateUpcomingInterview();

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
        updateUpcomingInterview();

        showToast("🗑️ Application Deleted");

    }

});
/* Dashboard Update Function */
function updateDashboard() {
    if (!totalApplications) {
        return;
    }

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
    if (!goalCount) {
        return;
    }
    const goal = 50;

    const completed = applications.length;

    const percentage = Math.min((completed / goal) * 100,100);

    goalCount.textContent = completed;

    progressFill.style.width = percentage + "%";

    progressText.textContent = Math.round(percentage) + "% Completed";

}
function updateUpcomingInterview() {
     if (!upcomingCompany) {
        return;
    }

    const upcomingInterviews = applications.filter(function(application){

        return application.interviewDate &&
               new Date(application.interviewDate) >= new Date();

    });

    if(upcomingInterviews.length===0){

        upcomingCompany.textContent="-";
        upcomingRole.textContent="-";
        upcomingDate.textContent="-";
        daysLeft.textContent="No Upcoming Interview";

        return;

    }

    upcomingInterviews.sort(function(a,b){

        return new Date(a.interviewDate)-new Date(b.interviewDate);

    });

    const nextInterview=upcomingInterviews[0];

    upcomingCompany.textContent=nextInterview.company;
    upcomingRole.textContent=nextInterview.role;
    upcomingDate.textContent=nextInterview.interviewDate;

    const today=new Date();
    const interview=new Date(nextInterview.interviewDate);

    const diff=Math.ceil((interview-today)/(1000*60*60*24));

    daysLeft.textContent="⏳ "+diff+" Day(s) Left";

}
/* Chart Update Function */
function updateChart() {
    if (!chartCanvas || typeof Chart === "undefined") {
        return;
    }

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
                interviewDate: "2026-07-12"
            },
            {
                id: 2,
                company: "Infosys",
                role: "System Engineer",
                status: "Applied",
                interviewDate: "2026-07-12"
            },
            {
                id: 3,
                company: "TCS",
                role: "Ninja",
                status: "Interview",
                interviewDate: "2026-07-12"
            },
            {
                id: 4,
                company: "Accenture",
                role: "ASE",
                status: "Selected",
                interviewDate: "2026-07-12"
            },
            {
                id: 5,
                company: "Wipro",
                role: "System Engineer",
                status: "Rejected",
                interviewDate: "2026-07-12"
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
            <td>${application.interviewDate}</td>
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

if (searchInput) {

    searchInput.addEventListener("input", function () {

        currentSearch = searchInput.value.toLowerCase().trim();

        applyFilters();

    });

}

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
function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function(){

        toast.classList.remove("show");

    },3000);

}
