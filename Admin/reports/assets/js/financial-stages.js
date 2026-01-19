/************************************************************
 * FINANCIAL MODULE – STAGE 2, 3, FD, 4
 ************************************************************/

/* ====== DROPDOWNS ====== */
function populateYearDropdowns() {
  receiptYear.innerHTML = utilYear.innerHTML = fdYear.innerHTML =
    '<option value="">Select</option>';

  financialData.forEach(y => {
    receiptYear.innerHTML += `<option>${y.financialYear}</option>`;
    utilYear.innerHTML += `<option>${y.financialYear}</option>`;
    fdYear.innerHTML += `<option>${y.financialYear}</option>`;
  });
}

function loadBanks(yearSelect, bankSelect) {
  bankSelect.innerHTML = '<option value="">Select</option>';
  const year = financialData.find(y => y.financialYear === yearSelect.value);
  if (!year) return;

  year.accounts.forEach(a => {
    if (!a.isClosed) bankSelect.innerHTML += `<option>${a.bank}</option>`;
  });
}

/* ====== STAGE 2 – RECEIPTS ====== */
function addReceipt() {
  const year = financialData.find(y => y.financialYear === receiptYear.value);
  const acc = year.accounts.find(a => a.bank === receiptBank.value);

  acc.receipts.push({
    type: receiptType.value,
    amount: Number(receiptAmount.value)
  });

  recalc(acc);
}

/* ====== STAGE 3 – UTILIZATION ====== */
function addUtilization() {
  const year = financialData.find(y => y.financialYear === utilYear.value);
  const acc = year.accounts.find(a => a.bank === utilBank.value);

  acc.utilizations.push({
    type: utilType.value,
    amount: Number(utilAmount.value)
  });

  recalc(acc);
}

/* ====== FD STAGE ====== */
function addFD() {
  const year = financialData.find(y => y.financialYear === fdYear.value);
  const acc = year.accounts.find(a => a.bank === fdBank.value);

  acc.fds.push({
    amount: Number(fdAmount.value),
    status: fdStatus.value,
    encashedAmount: Number(fdEncashedAmount.value || 0)
  });

  acc.closingBalance -= Number(fdAmount.value);

  if (fdStatus.value === "Encashed") {
    acc.closingBalance += Number(fdEncashedAmount.value);
  }

  recalc(acc);
}

/* ====== CALCULATION ====== */
function recalc(acc) {
  const totalR = acc.receipts.reduce((s, r) => s + r.amount, 0);
  const totalU = acc.utilizations.reduce((s, u) => s + u.amount, 0);

  acc.closingBalance =
    acc.openingBalance +
    acc.accruedInterest +
    totalR -
    totalU;

  summaryBank.innerText = acc.bank;
  totalReceived.innerText = totalR;
  totalUtilized.innerText = totalU;
  closingBalance.innerText = acc.closingBalance;
}

/* ====== CLOSE ACCOUNT ====== */
function closeAccount() {
  const year = financialData.find(y => y.financialYear === closeYear.value);
  const acc = year.accounts.find(a => a.bank === closeBank.value);

  const closingYear = "20" + year.financialYear.split("-")[1];
  acc.isClosed = true;
  acc.closingDate = `31-03-${closingYear}`;

  alert(`Account closed on ${acc.closingDate}`);
  renderYearTable();
  populateYearDropdowns();
}

/* ====== INIT ====== */
document.addEventListener("DOMContentLoaded", populateYearDropdowns);
