/************************************************************
 * FINANCIAL MODULE – STAGE 1 (MASTER)
 ************************************************************/

let financialData = [];

/* ====== UTIL ====== */
function getLatestYear() {
  return financialData.length ? financialData[financialData.length - 1] : null;
}

/* ====== STAGE 1 UI ====== */
function openFinancialYearForm() {
  financialYearForm.classList.remove("d-none");
  financialYear.value = "";
  bankAccount.value = "";
  openingBalance.value = "";
  accruedInterest.value = 0;
  openingBalance.readOnly = false;
}

function cancelForm() {
  financialYearForm.classList.add("d-none");
}

function onYearOrBankChange() {
  const fy = financialYear.value;
  const bank = bankAccount.value;
  const latest = getLatestYear();

  if (!latest || fy === latest.financialYear) {
    openingBalance.readOnly = false;
    return;
  }

  const prevAcc = latest.accounts.find(a => a.bank === bank);
  if (prevAcc) {
    openingBalance.value = prevAcc.closingBalance;
    openingBalance.readOnly = true;
  }
}

/* ====== SAVE YEAR + ACCOUNT ====== */
function saveFinancialYear() {
  if (!financialYear.value || !bankAccount.value) {
    alert("Select Financial Year and Bank Account");
    return;
  }

  let yearObj = financialData.find(y => y.financialYear === financialYear.value);
  if (!yearObj) {
    yearObj = { financialYear: financialYear.value, accounts: [] };
    financialData.push(yearObj);
  }

  yearObj.accounts.push({
    bank: bankAccount.value,
    openingBalance: Number(openingBalance.value),
    accruedInterest: Number(accruedInterest.value),
    receipts: [],
    utilizations: [],
    fds: [],
    closingBalance: Number(openingBalance.value),
    isClosed: false,
    closingDate: null
  });

  renderYearTable();
  populateYearDropdowns();
  cancelForm();
}

/* ====== TABLE ====== */
function renderYearTable() {
  financialYearTable.innerHTML = "";
  financialData.forEach(y => {
    y.accounts.forEach(a => {
      financialYearTable.innerHTML += `
        <tr>
          <td>${y.financialYear}</td>
          <td>${a.bank}</td>
          <td>${a.openingBalance}</td>
          <td>${a.closingBalance}</td>
          <td>${a.isClosed ? "Closed" : "Active"}</td>
        </tr>`;
    });
  });
}

/* ====== DUMMY DATA ====== */
financialData = [
  {
    financialYear: "2023-24",
    accounts: [
      {
        bank: "SBI - 1234",
        openingBalance: 500000,
        accruedInterest: 0,
        receipts: [],
        utilizations: [],
        fds: [],
        closingBalance: 650000,
        isClosed: true,
        closingDate: "31-03-2024"
      }
    ]
  }
];

renderYearTable();
