// Get buttons
const exportBtn = document.getElementById("exportBtn");
const clearBtn = document.getElementById("clearBtn");

// Export Applications
exportBtn.addEventListener("click", function () {

    const applications =
        JSON.parse(localStorage.getItem("applications")) || [];

    if (applications.length === 0) {

        alert("No applications found!");

        return;

    }

    const data =
        JSON.stringify(applications, null, 2);

    const blob =
        new Blob([data], { type: "application/json" });

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download = "applications.json";

    link.click();

    URL.revokeObjectURL(url);

});

// Clear All Data
clearBtn.addEventListener("click", function () {

    const answer =
        confirm("Are you sure you want to clear all application data?");

    if (answer) {

        localStorage.removeItem("applications");

        alert("All application data has been deleted.");

    }

});