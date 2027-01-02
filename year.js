// Footer copyright year: moves on by itself each new year. The year in the HTML shows if this doesn't run.
document.querySelectorAll('.year').forEach(el => {
  el.textContent = Math.max(Number(el.textContent), new Date().getFullYear());
});
