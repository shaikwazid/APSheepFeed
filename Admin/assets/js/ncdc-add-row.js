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


function updateMemberSummary() {

  let loan = 0;
  let subsidy = 0;

  const tbody = document.getElementById("memberSummaryTable");
  tbody.innerHTML = "";

  let index = 1;

  document.querySelectorAll(".member-disbursement-row").forEach(row => {

    const psbcs = row.querySelector(".psbcs")?.value || "";
    const member = row.querySelector(".member")?.value || "";
    const component = row.querySelector(".component")?.value || "";
    const amount = Number(row.querySelector(".amount")?.value) || 0;

    if (!amount) return;

    if (component === "Loan") loan += amount;
    if (component === "Subsidy") subsidy += amount;

    tbody.innerHTML += `
      <tr>
        <td>${index++}</td>
        <td>${psbcs}</td>
        <td>${member}</td>
        <td>${component}</td>
        <td class="text-end">${amount.toLocaleString()}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary">View</button>
          <button class="btn btn-sm btn-outline-warning">Edit</button>
          <button class="btn btn-sm btn-outline-danger">Delete</button>
        </td>
      </tr>
    `;
  });

  const totalDisbursed = loan + subsidy;
  const balance = STATE_FUND_RECEIVED - totalDisbursed;

  // 🔑 Update cards
  document.getElementById("totalFundAvailable").innerText =
    `₹ ${STATE_FUND_RECEIVED.toLocaleString()}`;

  document.getElementById("totalDisbursed").innerText =
    `₹ ${totalDisbursed.toLocaleString()}`;


  document.getElementById("loanDisbursed").innerText =
    `₹ ${loan.toLocaleString()}`;

  document.getElementById("subsidyDisbursed").innerText =
    `₹ ${subsidy.toLocaleString()}`;

  document.getElementById("balanceAvailable").innerText =
    `₹ ${balance.toLocaleString()}`;
}



/* ================= CORRECT DUMMY MEMBER DISBURSEMENT ================= */

const STATE_FUND_RECEIVED = 1000000; // ₹1,00,00,000 (example)

const dummyMemberDisbursements = [
  {
    psbcs: "PSBCS-1",
    member: "Member-001",
    component: "Loan",
    amount: 60000,
    date: "2024-06-10"
  },
  {
    psbcs: "PSBCS-1",
    member: "Member-001",
    component: "Subsidy",
    amount: 20000,
    date: "2024-06-10"
  },
  {
    psbcs: "PSBCS-2",
    member: "Member-015",
    component: "Loan",
    amount: 30000,
    date: "2024-07-05"
  },
  {
    psbcs: "PSBCS-2",
    member: "Member-015",
    component: "Subsidy",
    amount: 10000,
    date: "2024-07-05"
  }
];




function loadDummyMemberDisbursements() {

  const container = document.querySelector(".member-disbursement-container");
  const firstRow = container.querySelector(".member-disbursement-row");

  container.innerHTML = "";

  dummyMemberDisbursements.forEach(item => {
    const row = firstRow.cloneNode(true);

    row.querySelector(".psbcs").value = item.psbcs;
    row.querySelector(".member").value = item.member;
    row.querySelector(".component").value = item.component;
    row.querySelector(".amount").value = item.amount;
    row.querySelector(".date").value = item.date;

    container.appendChild(row);
  });

  updateMemberSummary();
}


document.addEventListener("DOMContentLoaded", function () {
  loadDummyMemberDisbursements();
});



