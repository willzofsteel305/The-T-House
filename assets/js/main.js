function setFooterYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll("#year").forEach((node) => {
    node.textContent = year;
  });
}

function initMobileNavigation() {
  document.querySelectorAll("[data-mobile-navigation]").forEach((select) => {
    select.addEventListener("change", () => {
      if (select.value) {
        window.location.assign(select.value);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  initMobileNavigation();
});
