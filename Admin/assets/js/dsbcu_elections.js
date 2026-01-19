document.addEventListener("DOMContentLoaded", function () {

  const electionYes = document.getElementById("electionYes");
  const electionNo  = document.getElementById("electionNo");

  const yesSection = document.getElementById("electionYesSection");
  const noSection  = document.getElementById("electionNoSection");
  const committeeSection = document.getElementById("managingCommitteeSection");

  // SAFETY CHECK
  if (!electionYes || !electionNo) return;

  // =========================
  // DEFAULT STATE (YES)
  // =========================
  yesSection.style.display = "block";
  committeeSection.style.display = "block";
  noSection.style.display = "none";

  // =========================
  // WHEN YES SELECTED
  // =========================
  electionYes.addEventListener("change", function () {
    yesSection.style.display = "block";
    committeeSection.style.display = "block";
    noSection.style.display = "none";
  });

  // =========================
  // WHEN NO SELECTED
  // =========================
  electionNo.addEventListener("change", function () {
    noSection.style.display = "block";
    yesSection.style.display = "none";
    committeeSection.style.display = "none";
  });

});

// =======================================
// MANAGING COMMITTEE ADD / REMOVE
// =======================================
document.addEventListener("click", function (e) {

  // ADD ROW
  if (e.target.classList.contains("addManagingRow")) {

    const container = document.getElementById("managingCommitteeContainer");
    if (!container) return;

    const currentRow = e.target.closest(".managing-row");
    if (!currentRow) return;

    const newRow = currentRow.cloneNode(true);

    newRow.querySelectorAll("input").forEach(i => i.value = "");
    newRow.querySelectorAll("select").forEach(s => s.selectedIndex = 0);

    container.appendChild(newRow);
  }

  // REMOVE ROW
  if (e.target.classList.contains("removeManagingRow")) {

    const rows = document.querySelectorAll(".managing-row");

    if (rows.length > 1) {
      e.target.closest(".managing-row").remove();
    }
  }

});
