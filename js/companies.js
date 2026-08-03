console.log("Companies.js Loaded");

const companyTableBody = document.getElementById("applicationTableBody");


console.log(applications);
companyTableBody.innerHTML = "";
const companies = {};
applications.forEach(function(application) {

    if (!companies[application.company]) {

        companies[application.company] = {

            total: 0,
            interview: 0,
            offers: 0

        };

    }
    companies[application.company].total++;
    if (application.status === "Interview") {
        companies[application.company].interview++;
    }
     if (application.status === "Selected") {
        companies[application.company].offers++;
    }

});
console.log(companies);
Object.keys(companies).forEach(function(company) {

    const newRow = document.createElement("tr");
    newRow.dataset.company = company;

    newRow.innerHTML = `
        <td>${company}</td>
        <td>${companies[company].total}</td>
        <td>${companies[company].interview}</td>
        <td>${companies[company].offers}</td>
         <td>
            <button class="editBtn">✏️ Edit</button>
            <button class="deleteBtn">🗑 Delete</button>
        </td>
    `;

    companyTableBody.appendChild(newRow);
    newRow.addEventListener("click", function () {

        localStorage.setItem("selectedCompany", newRow.dataset.company);

        window.location.href = "company-details.html";

    });

});
