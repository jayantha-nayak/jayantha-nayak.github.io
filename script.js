document.getElementById("year").textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll(".tab-btn");
const projectRows = document.querySelectorAll(".proj-row");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectRows.forEach((row) => {
      const cat = row.getAttribute("data-category");
      if (filter === "all" || cat === filter) {
        row.classList.remove("hidden");
      } else {
        row.classList.add("hidden");
      }
    });
  });
});
