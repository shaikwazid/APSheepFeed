
function addBankRow() {
const container = document.getElementById("bankDetailsContainer");
const firstRow = container.querySelector(".bank-row");

// Clone the first row
const newRow = firstRow.cloneNode(true);

// Clear all input values in cloned row
newRow.querySelectorAll("input, select").forEach(field => {
    if (field.type === "file") {
    field.value = "";
    } else {
    field.value = "";
    }
});

container.appendChild(newRow);
}

function removeBankRow(button) {
const container = document.getElementById("bankDetailsContainer");
const allRows = container.querySelectorAll(".bank-row");

// Prevent removing the last row
if (allRows.length === 1) {
    alert("At least one bank detail is required");
    return;
}

button.closest(".bank-row").remove();
}

