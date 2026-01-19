document.addEventListener("DOMContentLoaded", function () {

  const registerPairs = [
    "inspection",
    "census",
    "gbm",
    "mcm",
    "insurance",
    "cashBook",
    "shareCapital",
    "societyList",
    "processingFee",
    "admission",
    "newSociety",
    "ncdcLoan",
    "ncdcScheme",
    "mortgage",
    "federation",
    "glScheme",
    "glDisbursement",
    "nlmTraining",
    "centralStock",
    "furniture"
  ];

  registerPairs.forEach(key => {
    const yes = document.getElementById(key + "Yes");
    const no  = document.getElementById(key + "No");
    const noSection = document.getElementById(key + "NoSection");

    if (!yes || !no || !noSection) return;

    // default YES
    noSection.classList.add("d-none");

    yes.addEventListener("change", () => {
      noSection.classList.add("d-none");
    });

    no.addEventListener("change", () => {
      noSection.classList.remove("d-none");
    });
  });

});
