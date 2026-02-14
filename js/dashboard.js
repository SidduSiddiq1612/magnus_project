// ================= Protect Page =================
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "/index.html";
}

// ================= Logout =================
function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/index.html";
}

// ================= Toggle Submenu =================
function toggleMenu(menuId, iconId) {

  const menu = document.getElementById(menuId);
  const icon = document.getElementById(iconId);

  // Close other submenus
  document.querySelectorAll('.submenu').forEach(sm => {
    if (sm.id !== menuId) sm.style.display = "none";
  });

  // Reset other arrows
  document.querySelectorAll('.arrow').forEach(ic => {
    if (ic.id !== iconId) ic.classList.remove("rotate");
  });

  // Toggle selected menu
  if (menu.style.display === "block") {
    menu.style.display = "none";
    icon.classList.remove("rotate");
  } else {
    menu.style.display = "block";
    icon.classList.add("rotate");
  }
}
