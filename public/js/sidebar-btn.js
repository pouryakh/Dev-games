document.getElementById("toggleSidebar").addEventListener("click", function () {
  const sidebar = document.getElementById("mySidebar");
  sidebar.style.display = sidebar.style.display === "none" ? "block" : "none";
});

function disableScroll() {
  document.body.style.overflow = "hidden";
}

//! ---------- close btn ------------- //

document.getElementById("closeSidebar").addEventListener("click", function () {
  document.getElementById("mySidebar").style.display = "none";
});

function enableScroll() {
  document.body.style.overflow = "auto";
}
