let auditIndex = 1;
let paraIndex = 1;

/* ================= CLICK EVENTS ================= */
document.addEventListener("click", function (e) {

  /* ============ ADD AUDIT ============ */
  if (e.target.classList.contains("addAudit")) {
    auditIndex++;

    const main = document.getElementById("auditMainContainer");
    const first = main.querySelector(".audit-block");
    const clone = first.cloneNode(true);

    clone.querySelectorAll("input, textarea, select").forEach(el => {
      if (el.type === "radio") el.checked = false;
      else el.value = "";
    });

    clone.querySelectorAll(".replyYesBlock, .replyNoBlock, .disposalReason")
         .forEach(b => b.classList.add("d-none"));

    clone.querySelectorAll(".reply-status").forEach(r => {
      r.name = "reply_status_audit_" + auditIndex;
    });

    main.appendChild(clone);
  }

  /* ============ REMOVE AUDIT ============ */
  if (e.target.classList.contains("removeAudit")) {
    const audits = document.querySelectorAll(".audit-block");
    if (audits.length > 1) {
      e.target.closest(".audit-block").remove();
    }
  }

  /* ============ ADD PARA ============ */
  if (e.target.classList.contains("addPara")) {
    paraIndex++;

    const container = e.target.closest(".audit-block").querySelector("#paraContainer");
    const firstPara = container.querySelector(".para-row");
    const clone = firstPara.cloneNode(true);

    clone.querySelectorAll("input, textarea").forEach(el => {
      if (el.type === "radio") el.checked = false;
      else el.value = "";
    });

    clone.querySelectorAll(".replyYesBlock, .replyNoBlock, .disposalReason")
         .forEach(b => b.classList.add("d-none"));

    clone.querySelectorAll(".reply-status").forEach(r => {
      r.name = "reply_status_para_" + paraIndex;
    });

    container.appendChild(clone);
  }

  /* ============ REMOVE PARA ============ */
  if (e.target.classList.contains("removePara")) {
    const container = e.target.closest("#paraContainer");
    if (container.querySelectorAll(".para-row").length > 1) {
      e.target.closest(".para-row").remove();
    }
  }
});

/* ================= CHANGE EVENTS ================= */
document.addEventListener("change", function (e) {

  /* ===== Reply Submitted YES / NO ===== */
  if (e.target.classList.contains("reply-status")) {
    const para = e.target.closest(".para-row");

    if (e.target.value === "yes") {
      para.querySelector(".replyYesBlock").classList.remove("d-none");
      para.querySelector(".replyNoBlock").classList.add("d-none");
    }

    if (e.target.value === "no") {
      para.querySelector(".replyNoBlock").classList.remove("d-none");
      para.querySelector(".replyYesBlock").classList.add("d-none");
    }
  }

  /* ===== Disposal YES / NO ===== */
  if (e.target.classList.contains("disposal-status")) {
    const para = e.target.closest(".para-row");
    const reason = para.querySelector(".disposalReason");

    if (e.target.value === "no") {
      reason.classList.remove("d-none");
    } else {
      reason.classList.add("d-none");
    }
  }

});
