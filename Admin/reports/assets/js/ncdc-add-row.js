/* ================= LEVEL 1 : NCDC LOAN ================= */

function addNcdcLoan() {
  const container = document.getElementById("ncdcLoanMainContainer");
  const firstLoan = container.querySelector(".ncdc-main-loan");
  const newLoan = firstLoan.cloneNode(true);

  clearInputs(newLoan);
  container.appendChild(newLoan);
}

function removeNcdcLoan(btn) {
  const container = document.getElementById("ncdcLoanMainContainer");
  if (container.children.length === 1) {
    alert("At least one NCDC loan is required");
    return;
  }
  btn.closest(".ncdc-main-loan").remove();
}

/* ================= LEVEL 1 : GROUP LENDING ================= */

function addGroupLoan() {
  const container = document.getElementById("groupLoanMainContainer");
  const firstLoan = container.querySelector(".group-main-loan");
  const newLoan = firstLoan.cloneNode(true);

  clearInputs(newLoan);
  container.appendChild(newLoan);
}

function removeGroupLoan(btn) {
  const container = document.getElementById("groupLoanMainContainer");
  if (container.children.length === 1) {
    alert("At least one Group Lending entry is required");
    return;
  }
  btn.closest(".group-main-loan").remove();
}

/* ================= LEVEL 2 : INNER ADD ROW (FIXED) ================= */

function addInnerRow(btn, containerClass, rowClass) {
  // 🔑 Find nearest card-body (works for both NCDC & Group)
  const cardBody = btn.closest(".card-body");

  const container = cardBody.querySelector("." + containerClass);
  const firstRow = container.querySelector("." + rowClass);
  const newRow = firstRow.cloneNode(true);

  clearInputs(newRow);
  container.appendChild(newRow);
}

function removeInnerRow(btn, rowClass) {
  const row = btn.closest("." + rowClass);
  const container = row.parentElement;

  if (container.children.length === 1) {
    alert("At least one entry is required");
    return;
  }

  row.remove();
}

/* ================= COMMON ================= */

function clearInputs(block) {
  block.querySelectorAll("input, select").forEach(el => {
    if (el.type === "file") {
      el.value = "";
    } else {
      el.value = "";
    }
  });
}

/* ================= ACCRUED INTEREST ADD / REMOVE ROW ================= */

document.addEventListener("click", function (e) {

  // ADD ROW
  if (e.target.closest(".btn-success")) {
    const currentRow = e.target.closest(".interest-row");
    const container = currentRow.parentElement;

    const newRow = currentRow.cloneNode(true);

    // clear inputs & selects
    newRow.querySelectorAll("input, select").forEach(el => {
      el.value = "";
    });

    container.appendChild(newRow);
  }

  // REMOVE ROW
  if (e.target.closest(".btn-danger")) {
    const currentRow = e.target.closest(".interest-row");
    const container = currentRow.parentElement;

    if (container.querySelectorAll(".interest-row").length === 1) {
      alert("At least one Accrued Interest entry is required.");
      return;
    }

    currentRow.remove();
  }

});
