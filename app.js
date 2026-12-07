const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

document.querySelectorAll(".copy-kw").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-kw") || "";
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制：${text}`);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast(`已复制：${text}`);
    }
  });
});

const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".product-card");
const groups = document.querySelectorAll(".group-block");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    cards.forEach((card) => {
      const hdmi = card.getAttribute("data-hdmi");
      const speed = card.getAttribute("data-speed");
      let show = false;
      if (filter === "all") show = true;
      else if (filter === "no-hdmi") show = hdmi === "no";
      else if (filter === "with-hdmi") show = hdmi === "yes";
      else if (filter === "fast") show = speed === "2.5g";

      card.classList.toggle("hidden", !show);
    });

    groups.forEach((group) => {
      const visibleCards = group.querySelectorAll(".product-card:not(.hidden)").length;
      group.classList.toggle("hidden", visibleCards === 0);
    });
  });
});
