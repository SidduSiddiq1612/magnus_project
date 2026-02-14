// ================= LOGIN PROTECTION =================
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "login.html";
}

// ================= BUILD LAYOUT =================
document.getElementById("app").innerHTML = `
<div class="header">
    <div class="header-left">
        <i class="fa-solid fa-bars menu-toggle" onclick="toggleSidebar()"></i>
        <div class="header-title">Magnus</div>
    </div>

    <a href="#" class="logout" onclick="logoutUser()">
        <i class="fa-solid fa-arrow-right-from-bracket"></i> Logout
    </a>
</div>

<div class="page">

    <aside class="sidebar" id="sidebar">

        <div class="profile">
            <i class="fa-solid fa-circle-user"></i>
            <div class="profile-text">
                <strong>Guest User</strong>
                <small>User</small>
            </div>
        </div>

        <div class="menu">

            <div class="menu-item" onclick="loadPage('Pages/dashboard.html')">
                <span><i class="fa-solid fa-house"></i> <span class="text">Home</span></span>
            </div>

            <!-- EMPLOYEE -->
            <div class="menu-item" onclick="toggleMenu('employeeMenu','empIcon')">
                <span>
                    <i class="fa-solid fa-users"></i>
                    <span class="text">Employee</span>
                </span>
                <i id="empIcon" class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="employeeMenu" class="submenu">
                <a href="#" onclick="loadPage('Pages/employee-create.html')">
                    <i class="fa-solid fa-pen-to-square"></i>
                    <span class="text">Create</span>
                </a>
                <a href="#" onclick="loadPage('Pages/employee-search.html')">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span class="text">Search</span>
                </a>
            </div>

            <!-- MORE -->
            <div class="menu-item" onclick="toggleMenu('moreMenu','moreIcon')">
                <span>
                    <i class="fa-solid fa-bars"></i>
                    <span class="text">More</span>
                </span>
                <i id="moreIcon" class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="moreMenu" class="submenu">
                <a href="#" onclick="loadPage('Pages/multipletabs.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Multiple Tabs</span></a>
                <a href="#" onclick="loadPage('Pages/menu.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Menu</span></a>
                <a href="#" onclick="loadPage('Pages/autocomplete.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Autocomplete</span></a>
                <a href="#" onclick="loadPage('Pages/collapsible.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Collapsible</span></a>
                <a href="#" onclick="loadPage('Pages/images.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Images</span></a>
                <a href="#" onclick="loadPage('Pages/slider.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Slider</span></a>
                <a href="#" onclick="loadPage('Pages/tooltips.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Tooltips</span></a>
                <a href="#" onclick="loadPage('Pages/popups.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Popups</span></a>
                <a href="#" onclick="loadPage('Pages/links.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">Links</span></a>
                <a href="#" onclick="loadPage('Pages/cssproperties.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">CSS Properties</span></a>
                <a href="#" onclick="loadPage('Pages/iframes.html')"><i class="fa-regular fa-thumbs-up"></i> <span class="text">iFrames</span></a>
            </div>

            <div class="menu-item" onclick="loadPage('Pages/settings.html')">
                <span><i class="fa-solid fa-gear"></i> <span class="text">Settings</span></span>
            </div>

        </div>
    </aside>

    <div class="main">
        <main class="content" id="content-area"></main>

        <footer class="footer">
            Copyright © 2026
            <a href="https://jalatechnologies.com/" target="_blank">
                JALA Technologies
            </a>. All rights reserved.
        </footer>
    </div>
</div>
`;

// Load default page
loadPage("Pages/dashboard.html");


// ================= LOAD PAGE =================
function loadPage(page) {
    fetch(page)
        .then(res => res.text())
        .then(data => {
            document.getElementById("content-area").innerHTML = data;
        })
        .catch(() => {
            document.getElementById("content-area").innerHTML =
                "<h2>Page Not Found</h2>";
        });
}


// ================= TOGGLE SUBMENU =================
function toggleMenu(menuId, iconId) {
    const menu = document.getElementById(menuId);
    const icon = document.getElementById(iconId);

    if (menu.style.display === "block") {
        menu.style.display = "none";
        icon.classList.remove("rotate");
    } else {
        menu.style.display = "block";
        icon.classList.add("rotate");
    }
}


// ================= SIDEBAR COLLAPSE =================
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("collapsed");
}


// ================= LOGOUT =================
function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}
