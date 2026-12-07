(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("is-open", open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));
  const dialog = document.querySelector("#command-dialog");
  const commandInput = document.querySelector("#command-input");
  const links = [...document.querySelectorAll(".command-results a")];
  const openCommand = () => { if (!dialog?.open) dialog?.showModal(); commandInput?.focus(); };
  document.querySelector(".command-trigger")?.addEventListener("click", openCommand);
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openCommand(); }
    if (event.key === "Escape" && dialog?.open) dialog.close();
  });
  commandInput?.addEventListener("input", () => {
    const query = commandInput.value.trim().toLowerCase();
    links.forEach(link => { link.hidden = !link.textContent.toLowerCase().includes(query); });
  });
  links.forEach(link => link.addEventListener("click", () => {
    dialog?.close();
    if (commandInput) commandInput.value = "";
    links.forEach(item => { item.hidden = false; });
  }));
})();