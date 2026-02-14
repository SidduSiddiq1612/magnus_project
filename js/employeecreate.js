// Protect Page
if(!localStorage.getItem("isLoggedIn")){
  window.location.href = "../index.html";
}

function logoutUser(){
  localStorage.removeItem("isLoggedIn");
  window.location.href = "../index.html";
}
