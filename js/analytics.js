// ==============================
// ANALYTICS
// ==============================

const applications =
    JSON.parse(localStorage.getItem("applications")) || [];

// ==============================
// DOM ELEMENTS
// ==============================

const totalApplications = document.getElementById("totalApplications");
const selectedCount = document.getElementById("selectedCount");
const rejectedCount = document.getElementById("rejectedCount");
const interviewCount = document.getElementById("interviewCount");
const appliedCount = document.getElementById("appliedCount");
const successRate = document.getElementById("successRate");

const statusSummary = document.getElementById("statusSummary");
const topCompanies = document.getElementById("topCompanies");

// ==============================
// COUNTS
// ==============================

const total = applications.length;

const selected = applications.filter(function (application) {
    return application.status === "Selected";
}).length;

const rejected = applications.filter(function (application) {
    return application.status === "Rejected";
}).length;

const interview = applications.filter(function (application) {
    return application.status === "Interview";
}).length;

const applied = applications.filter(function (application) {
    return application.status === "Applied";
}).length;

// ==============================
// DISPLAY CARDS
// ==============================

totalApplications.textContent = total;
selectedCount.textContent = selected;
rejectedCount.textContent = rejected;
interviewCount.textContent = interview;
appliedCount.textContent = applied;

const rate =
    total === 0
        ? 0
        : ((selected / total) * 100).toFixed(2);

successRate.textContent = rate + "%";

// ==============================
// STATUS SUMMARY
// ==============================

statusSummary.innerHTML = `
    <div>
        <span>Applied</span>
        <strong>${applied}</strong>
    </div>

    <div>
        <span>Interview</span>
        <strong>${interview}</strong>
    </div>

    <div>
        <span>Selected</span>
        <strong>${selected}</strong>
    </div>

    <div>
        <span>Rejected</span>
        <strong>${rejected}</strong>
    </div>
`;

// ==============================
// TOP COMPANIES
// ==============================

const companyCounts = {};

applications.forEach(function (application) {

    if (companyCounts[application.company]) {
        companyCounts[application.company]++;
    } else {
        companyCounts[application.company] = 1;
    }

});

const sortedCompanies =
    Object.entries(companyCounts).sort(function (a, b) {
        return b[1] - a[1];
    });

topCompanies.innerHTML = "";

if (sortedCompanies.length === 0) {

    topCompanies.innerHTML =
        "<p>No applications available.</p>";

} else {

    sortedCompanies.forEach(function (company) {

        topCompanies.innerHTML += `
            <div>
                <span>${company[0]}</span>
                <strong>${company[1]}</strong>
            </div>
        `;

    });

}