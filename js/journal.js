const todayNotes = document.getElementById("todayNotes");

const tomorrowGoal = document.getElementById("tomorrowGoal");

const saveJournalBtn = document.getElementById("saveJournalBtn");

todayNotes.value = localStorage.getItem("todayNotes") || "";

tomorrowGoal.value = localStorage.getItem("tomorrowGoal") || "";

saveJournalBtn.addEventListener("click", function () {

    localStorage.setItem("todayNotes", todayNotes.value);

    localStorage.setItem("tomorrowGoal", tomorrowGoal.value);

    alert("Journal Saved Successfully!");

});