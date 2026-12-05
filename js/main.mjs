// Opening status and today's row in the hours table. A progressive
// enhancement: without it the page still shows the fixed hours. The menu
// lives in js/menu.js so it doesn't depend on modules loading.
import { getOpenStatus, localTime } from "./hours.mjs";

/* ─── Opening status ─── */
function renderStatus() {
  const { open, text } = getOpenStatus(new Date());
  document.querySelectorAll("[data-status]").forEach((el) => {
    el.textContent = text;
    el.classList.toggle("is-open", open);
    el.classList.toggle("is-closed", !open);
    el.hidden = false;
  });

  const { day } = localTime(new Date());
  document.querySelectorAll(".horarios tr[data-dia]").forEach((row) => {
    const [from, to = from] = row.dataset.dia.split("-").map(Number);
    if (day >= from && day <= to) row.setAttribute("aria-current", "date");
    else row.removeAttribute("aria-current");
  });
}
try {
  renderStatus();
  setInterval(renderStatus, 60_000);
} catch (error) {
  console.error("Status de funcionamento indisponível", error);
}
