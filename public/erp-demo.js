document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("order-search");
  const orderRows = document.querySelectorAll(".order-row");
  const emptyState = document.getElementById("empty-state");

  let activeStatus = "ALL";
  let searchQuery = "";

  function filterOrders() {
    let visibleCount = 0;

    orderRows.forEach((row) => {
      const rowStatus = row.getAttribute("data-status") || "";
      const rowText = row.getAttribute("data-search") || "";

      const matchesStatus = activeStatus === "ALL" || rowStatus === activeStatus;
      const matchesSearch = rowText.includes(searchQuery);

      if (matchesStatus && matchesSearch) {
        row.classList.remove("hidden");
        visibleCount++;
      } else {
        row.classList.add("hidden");
      }
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleCount > 0);
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStatus = btn.getAttribute("data-filter") || "ALL";

      filterButtons.forEach((b) => {
        b.classList.remove("bg-cyan-400", "text-slate-950", "font-bold");
        b.classList.add("border", "border-slate-700", "bg-slate-900", "text-slate-300", "font-semibold");
      });

      btn.classList.remove("border", "border-slate-700", "bg-slate-900", "text-slate-300", "font-semibold");
      btn.classList.add("bg-cyan-400", "text-slate-950", "font-bold");

      filterOrders();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterOrders();
    });
  }

  // Modal controls
  const modal = document.getElementById("invoice-modal");
  const previewButtons = document.querySelectorAll(".preview-invoice-btn");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");

  function openModal(btn) {
    if (!modal) return;
    document.getElementById("modal-order-id").textContent = btn.dataset.id || "";
    document.getElementById("modal-client").textContent = btn.dataset.client || "";
    document.getElementById("modal-company").textContent = btn.dataset.company || "";
    document.getElementById("modal-garment").textContent = btn.dataset.garment || "";
    document.getElementById("modal-fabric").textContent = btn.dataset.fabric || "";
    document.getElementById("modal-fitting").textContent = btn.dataset.fitting || "";
    document.getElementById("modal-amount").textContent = btn.dataset.amount || "";
    document.getElementById("modal-deposit").textContent = btn.dataset.deposit || "";
    document.getElementById("modal-status").textContent = btn.dataset.status || "";
    document.getElementById("modal-measurements").textContent = btn.dataset.measurements || "";

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  previewButtons.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
});